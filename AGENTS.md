## Development

When starting the dev server, use background mode:

```
npx astro dev --background
```

Manage the background server with `npx astro dev stop`, `npx astro dev status`, and `npx astro dev logs`.

## Build & Verify

```
npm run build
```

## Project Structure

- **Framework**: Astro v7 (static output)
- **Styling**: Global CSS (`src/styles/global.css`) with CSS custom properties — no Tailwind
- **Font**: Setofont Variable。完整原始檔在 `src/assets/fonts/`；網站只提供 `scripts/subset-font.mjs` 產生的子集 `public/fonts/setofont/setofont-subset.woff2`（`prebuild` 自動執行）
- **Deploy**: 推送 `main` 後由 `.github/workflows/deploy.yml` 部署到 GitHub Pages
- **Content Collections**: `src/content.config.ts`
  - `blog` — 筆記文章 (`src/content/blog/`)
  - `projects` — 專案作品 (`src/content/projects/`)
  - `library` — 秘密書房藏書與閱讀心得 (`src/content/library/`)，不在導覽列與 sitemap 中，關於頁連點頭像三次進入
- **Pages**:
  - `/` — 首頁 (`src/pages/index.astro`)
  - `/blog/` — 筆記列表 (`src/pages/blog/index.astro`)
  - `/blog/[slug]/` — 筆記詳細頁 (`src/pages/blog/[...slug].astro` + `src/layouts/BlogPost.astro`)
  - `/projects/` — 專案列表 (`src/pages/projects/index.astro`)
  - `/projects/[slug]/` — 專案詳細頁 (`src/pages/projects/[...slug].astro` + `src/layouts/ProjectLayout.astro`)
  - `/about/` — 關於頁 (`src/pages/about.astro`)
  - `/library/` — 秘密書架 + 搜尋 (`src/pages/library/index.astro`)
  - `/library/[slug]/` — 閱讀心得頁 (`src/pages/library/[...slug].astro` + `src/layouts/BookLayout.astro`)
  - `/rss.xml` — RSS Feed (`src/pages/rss.xml.js`)
  - `404` — 找不到頁面 (`src/pages/404.astro`)

## Key Files

| Purpose | File |
|---------|------|
| Global styles & design tokens | `src/styles/global.css` |
| Header (nav + logo) | `src/components/Header.astro` |
| Footer (copyright + uptime counter) | `src/components/Footer.astro` |
| Base HTML head + font preload | `src/components/BaseHead.astro` |
| Shared reading styles, inline TOC, code copy & quote line breaks | `src/components/ReadingContent.astro` |
| Desktop TOC & active heading tracking | `src/components/TableOfContents.astro` |
| Tag graph on homepage (blog + projects tags) | `src/components/TagGraph.astro` |
| Experience timeline on about page | `src/components/Timeline.astro` |
| Book spine on library shelf | `src/components/BookSpine.astro` |
| Font subsetting script | `scripts/subset-font.mjs` |
| Site constants and homepage project pins (`PINNED_PROJECT_IDS`) | `src/consts.ts` |
| Content schemas | `src/content.config.ts` |

## Design System (CSS Variables)

```css
--bg: #fdfbf7;        /* 暖米白背景 */
--fg: #2d2a26;        /* 主文字色 */
--muted: #6e685f;     /* 次要文字 */
--border: #efe8e0;    /* 分隔線 */
--accent: #d4a5a5;    /* 粉灰玫瑰強調色 */
--accent-text: #854a50; /* 文字用深玫瑰色 */
--accent-light: #f5e6e6; /* 選取/標籤背景 */
--font-seto: 'Setofont Variable', system-ui, sans-serif;
```

## Conventions

- **極簡風**：大量留白、無陰影、低動態、單一強調色（秘密書房可有少量互動回饋）
- 字體大小：基礎 20px，行高 1.8
- 筆記、專案、閱讀心得共用 `ReadingContent.astro`：正文桌面 20px／手機 18px、行高 1.9，程式碼 16px／行高 24px
- 閱讀格式修改集中在共用元件；關於頁不套用此格式
- 目錄收錄 h2/h3；筆記與專案在 1024px 以上使用右側目錄，閱讀心得一律使用展開式目錄
- 引用區塊保留原始換行；程式碼複製與引用強制換行去重由共用元件的 script 處理
- 內容最大寬度：一般 800px；閱讀心得外框 920px、心得區 720px
- 連結 hover 才變色，無底線
- 首頁的最近筆記依發布日期顯示最新三篇。置頂作品依 `PINNED_PROJECT_IDS` 順序顯示最多三個，列出狀態與全部標籤
- 狀態標籤：`status` 欄位（已完成/進行中/維護中/封存）對應粉色標籤
- 專案/文章日期格式：繁中長格式 (2026年7月22日)

## Adding Content

日期欄位建議統一使用 `YYYY-MM-DD` 格式。

**新增筆記**：在 `src/content/blog/` 建立 `.md` 或 `.mdx`，frontmatter 需包含 `title`、`description`、`pubDate`、`tags` (可選)、`heroImage` (可選)、`updatedDate` (可選)

**新增專案**：在 `src/content/projects/` 建立 `.md` 或 `.mdx`，frontmatter 必填 `title`、`description`、`pubDate`。`tags` 預設空清單，`status` 預設「已完成」，其餘可選欄位為 `github`、`demo`、`heroImage`、`updatedDate`。

**新增藏書**：在 `src/content/library/` 建立 `.md` 或 `.mdx`，frontmatter 需包含 `title`、`author`、`description`、`finishedDate`、`rating` (0–5)、`tags` (可選)、`cover` (可選)、`spineColor` (六位數色碼，可選)、`favorite` (可選)、`sample` (正式藏書維持 false)

新增內容後若要在 dev 模式看到新字元，先執行 `npm run font:subset`。

## Gotchas

- 使用 `npx astro` 指令（非全域安裝）
- 開發工具列只在 dev 模式出現，正式建構不會包含
- 圖片優化自動處理（`astro:assets`）
- 中文編碼在 PowerShell 終端機可能顯示亂碼，瀏覽器正常
