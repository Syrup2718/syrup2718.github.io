# 糖漿の小窩

個人部落格 + 專案作品集，使用 Astro v7 建構，部署於 GitHub Pages。

## ✨ 特色

- **極簡風** 設計：暖米白背景、粉灰玫瑰強調色、Setofont Variable 字體
- **靜態生成**：主要內容零框架，僅在搜尋、標籤圖與小功能載入輕量 JavaScript
- **內容集合**：筆記、專案、藏書分離管理，支援 Markdown 與 MDX
- **共用閱讀格式**：標題分級、響應式目錄、引用換行與程式碼一鍵複製
- **秘密書房**：三連點關於頁頭像進入，可搜尋的閱讀書架與心得頁
- **自動優化**：圖片優化、Sitemap、RSS Feed、Open Graph

## 📁 常用檔案

| 用途 | 檔案 |
| --- | --- |
| 首頁版面 | [src/pages/index.astro](src/pages/index.astro) |
| 首頁置頂作品與站點設定 | [src/consts.ts](src/consts.ts) |
| 筆記、專案與藏書欄位 | [src/content.config.ts](src/content.config.ts) |
| 共用正文與展開式目錄 | [src/components/ReadingContent.astro](src/components/ReadingContent.astro) |
| 桌面側欄目錄 | [src/components/TableOfContents.astro](src/components/TableOfContents.astro) |
| 全域字體與配色 | [src/styles/global.css](src/styles/global.css) |

完整路由與維護慣例見 [AGENTS.md](AGENTS.md)。

## 🛠️ 本機開發

需要 Node.js **22.12.0 以上**。首次啟動：

```powershell
npm ci
npm run font:subset
npx astro dev --background
```

開啟 <http://localhost:4321>。開發伺服器統一使用背景模式。

| 指令 | 說明 |
|------|------|
| `npx astro dev stop` | 停止背景伺服器 |
| `npx astro dev status` | 查看背景伺服器狀態 |
| `npx astro dev logs` | 查看背景伺服器日誌 |
| `npm run build` | 自動更新字型子集，再建構至 `./dist/` |
| `npm run preview` | 本地預覽建構結果 |

## 🏠 首頁與置頂作品

「最近筆記」自動顯示最新三篇。「置頂作品」依 `PINNED_PROJECT_IDS` 的順序顯示最多三個專案，每個作品會列出狀態與全部標籤。清單為空時，首頁會隱藏置頂作品區。 [首頁設定](src/consts.ts)

要更換作品，把專案網址的最後一段填入清單。例如 `/projects/001_myblog/` 對應 `001_myblog`。將想放在最上面的作品移到清單第一個位置。

## 📝 內容管理

日期欄位 (`pubDate`、`updatedDate`、`finishedDate`) 建議統一使用 `YYYY-MM-DD` 格式。

### 新增筆記
在 `src/content/blog/` 建立 `.md` 或 `.mdx`：
```yaml
---
title: "文章標題"
description: "摘要描述"
pubDate: 2026-07-22
tags: ["筆記", "ROS2"]  # 可選，會出現在首頁標籤圖
heroImage: ./cover.jpg  # 可選
updatedDate: 2026-07-23 # 可選
---
```

### 新增專案
在 `src/content/projects/` 建立 `.md` 或 `.mdx`：
```yaml
---
title: "專案名稱"
description: "專案簡介"
pubDate: 2026-07-22
tags: ["Astro", "TypeScript"]     # 可選，預設空清單
status: "已完成"                  # 可選，預設已完成
github: "https://github.com/..."  # 可選
demo: "https://demo.example.com"  # 可選
heroImage: ./cover.jpg            # 可選
updatedDate: 2026-07-23          # 可選
---
```

專案狀態可選「已完成」、「進行中」、「維護中」或「封存」。

### 新增藏書
在 `src/content/library/` 建立 `.md` 或 `.mdx`：
```yaml
---
title: "書名"
author: "作者"
description: "一句話心得"
finishedDate: 2026-10-24
rating: 5
tags: ["小說", "科幻"]
cover: "./cover.jpg"       # 可選
spineColor: "#71889f"     # 六位數色碼
favorite: false            # 可選，預設 false
sample: false              # 正式藏書請維持 false
---

這裡撰寫完整閱讀心得……
```

秘密書房不會出現在主導覽或 sitemap，心得頁亦設定 `noindex, nofollow`；在關於頁連點頭像三次即可進入。

### 正文與閱讀格式

筆記、專案與閱讀心得均使用 `src/components/ReadingContent.astro`。修改正文排版、引用或程式碼複製功能時，優先調整此元件，避免在各版型重複設定。

- 使用 `##`、`###`、`####` 區分章節；大章節帶底線，子章節帶玫瑰色側線。
- 目錄收錄 `##` 與 `###`。筆記與專案在 1024px 以上顯示右側目錄，其餘寬度使用可展開目錄。閱讀心得一律使用可展開目錄。
- 引用區塊保留原始換行，不必在行尾加空白；一般正文仍依 Markdown 段落規則排版。
- 圍欄程式碼區塊支援複製，會保留縮排與換行；標示語言可套用語法高亮。複製與引用強制換行的去重處理需要 JavaScript。

例如，備註可以直接逐行撰寫：

```markdown
> **備註：**
> 第一點
> 第二點
```

關於頁僅沿用 `BlogPost.astro` 的外框，不套用正文閱讀格式。

### 字型子集

完整 Setofont 原始檔保存在 `src/assets/fonts/`，網站只會提供依目前內容產生的
`public/fonts/setofont/setofont-subset.woff2`。執行 `npm run build` 時會先自動掃描
`src/` 內的 `.astro`、`.md`、`.mdx`、`.ts`、`.js`、`.css`、`.json` 與 `.svg`，再更新字型子集。

開發期間新增文章或介面文案後，可執行 `npm run font:subset` 更新本機字型。

### 瀏覽計數與分享預覽

- 筆記列表的瀏覽計數會在項目接近畫面時載入，同時最多兩個請求。成功結果與 404（視為 0）會在目前分頁快取五分鐘；其他 HTTP 錯誤、逾時或資料異常保持空白，不寫入快取。瀏覽器停用儲存時仍可使用。
- `BaseHead.astro` 會依原圖比例產生最大 1200 × 630 的 JPEG 分享圖，供 Open Graph 與 Twitter 共用，不直接引用原始大圖。
- RSS Feed 依發布日期由新到舊排序。

計數邏輯的測試使用 Node.js 內建測試工具，無須額外安裝套件：

```powershell
node --experimental-strip-types --test tests/viewCounts.test.mjs
```

### 筆記搜尋與標籤篩選

筆記列表可搜尋標題、摘要與標籤，支援大小寫與全形字元正規化；多個關鍵字以空白分隔時必須全部符合。
標籤可多選，文章必須同時符合所有已選標籤，並可與搜尋搭配；再次點選已選標籤可單獨取消。
按「全部」只清除標籤，按「清除篩選」會一起清除搜尋與所有標籤。
標籤旁的數字為該標籤的總篇數，結果列顯示目前符合條件的篇數。
標題與筆記列表維持原本 800px 置中外框；在 1280px 以上，搜尋與標籤向右側留白延伸並隨頁面捲動固定，篩選欄寬度依可用空間調整、最多 256px。較窄的畫面維持放在列表上方，不擠窄筆記主欄。
結果數量與「清除篩選」保留在列表上方。視窗較矮時，右側篩選區可獨立捲動以操作所有標籤。

搜尋使用網址參數 `q`、每個標籤各用一個 `tag`（例如 `/blog/?tag=ros2&tag=robotic&q=環境`），重新整理或讀完文章返回時會保留條件；原有的單一標籤網址仍可使用。
搜尋只在瀏覽器本機執行，不需額外搜尋服務；JavaScript 無法使用時仍會顯示完整文章列表。

```powershell
node --experimental-strip-types --test tests/postSearch.test.mjs tests/viewCounts.test.mjs
```

## 🎨 設計系統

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

- 全站基礎字體：桌面 20px、手機 18px，行高 1.8
- 正文閱讀字體：桌面 20px、手機 18px，行高 1.9
- 程式碼：16px、行高 24px；桌面側欄目錄：主項 16px、子項 15px；展開式目錄：18px
- 一般內容最大寬度：800px；閱讀心得頁外框 920px、心得區 720px
- 大致維持無陰影與低動態；秘密書房使用少量互動回饋

## 🚀 部署

推送到 `main` 分支後，GitHub Actions (`.github/workflows/deploy.yml`) 會自動建構並部署到 GitHub Pages；也可以在 Actions 頁面手動執行。本地建構結果輸出至 `dist/`。

## 📄 授權

MIT License — 基於 [Astro Blog Template](https://github.com/withastro/astro/tree/main/packages/create-astro/templates/blog) 與 [Bear Blog](https://github.com/HermanMartinus/bearblog/) 改造。
