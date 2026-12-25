type CountStorage = Pick<Storage, 'getItem' | 'setItem'>;

interface ViewCountOptions {
  site: string;
  start: string;
  storage?: CountStorage;
  fetcher?: typeof fetch;
  now?: () => number;
}

const CACHE_TTL = 5 * 60 * 1000;

function normalizeCount(value: unknown): string | null {
  if (typeof value === 'number') {
    return Number.isSafeInteger(value) && value >= 0 ? String(value) : null;
  }
  if (typeof value !== 'string') return null;
  const count = value.trim();
  return /^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(count) ? count : null;
}

/** 成功結果與 404 暫存五分鐘；服務錯誤不偽裝成零，也不寫入快取。 */
export function createViewCountLoader({
  site, start, storage, fetcher = fetch, now = Date.now,
}: ViewCountOptions) {
  const memory = new Map<string, { count: string; expiresAt: number }>();
  const pending = new Map<string, Promise<string | null>>();

  function cached(key: string): string | null {
    const local = memory.get(key);
    if (local && local.expiresAt > now()) return local.count;
    memory.delete(key);
    try {
      const raw = storage?.getItem(key);
      if (!raw) return null;
      const entry = JSON.parse(raw);
      const count = normalizeCount(entry?.count);
      if (count !== null && typeof entry?.expiresAt === 'number' && entry.expiresAt > now()) {
        memory.set(key, { count, expiresAt: entry.expiresAt });
        return count;
      }
    } catch {
      // 瀏覽器停用儲存或舊快取損壞時，仍可正常取得計數。
    }
    return null;
  }

  async function request(path: string, key: string): Promise<string | null> {
    try {
      const response = await fetcher(
        `https://${site}.goatcounter.com/counter/${encodeURIComponent(path)}.json?start=${encodeURIComponent(start)}`,
        { signal: AbortSignal.timeout(8000) },
      );
      let count: string | null;
      if (response.status === 404) count = '0';
      else if (!response.ok) return null;
      else count = normalizeCount((await response.json())?.count);
      if (count === null) return null;

      const entry = { count, expiresAt: now() + CACHE_TTL };
      memory.set(key, entry);
      try {
        storage?.setItem(key, JSON.stringify(entry));
      } catch {
        // 儲存空間不可用時，仍保留目前頁面的記憶體快取。
      }
      return count;
    } catch {
      return null;
    }
  }

  return function load(path: string): Promise<string | null> {
    const key = `post-views:v1:${site}:${start}:${path}`;
    const count = cached(key);
    if (count !== null) return Promise.resolve(count);
    const existing = pending.get(key);
    if (existing) return existing;
    const result = request(path, key).finally(() => pending.delete(key));
    pending.set(key, result);
    return result;
  };
}
