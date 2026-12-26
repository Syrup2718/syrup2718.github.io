export function normalizeSearchText(value: string): string {
  return value.normalize('NFKC').toLocaleLowerCase('zh-TW').trim();
}

interface SearchablePost {
  searchText: string;
  tags: readonly string[];
}

export function matchesPost(post: SearchablePost, query: string, selectedTags: readonly string[] = []): boolean {
  const tags = new Set(selectedTags.map(normalizeSearchText).filter(Boolean));
  const postTags = new Set(post.tags.map(normalizeSearchText));
  if (![...tags].every((tag) => postTags.has(tag))) return false;
  const text = normalizeSearchText(post.searchText);
  return normalizeSearchText(query).split(/\s+/).filter(Boolean).every((term) => text.includes(term));
}

export function collectPostTags(posts: readonly { tags: readonly string[] }[]) {
  const tags = new Map<string, { key: string; label: string; count: number }>();
  for (const post of posts) {
    const seen = new Set<string>();
    for (const value of post.tags) {
      const key = normalizeSearchText(value);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      const existing = tags.get(key);
      if (existing) existing.count += 1;
      else tags.set(key, { key, label: value.trim(), count: 1 });
    }
  }
  return [...tags.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'zh-TW'));
}
