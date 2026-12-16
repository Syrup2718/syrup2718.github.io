# 糖漿の小窩

個人部落格 + 專案作品集，使用 Astro v7 建構，部署於 GitHub Pages。

## ✨ 特色

- **極簡風** 設計：暖米白背景、粉灰玫瑰強調色、Setofont Variable 字體
- **靜態生成**：主要內容零框架，僅在搜尋、標籤圖與小功能載入輕量 JavaScript
- **內容集合**：筆記、專案、藏書分離管理，支援 Markdown 與 MDX
- **共用閱讀格式**：標題分級、響應式目錄、引用換行與程式碼一鍵複製
- **秘密書房**：三連點關於頁頭像進入，可搜尋的閱讀書架與心得頁
- **自動優化**：圖片優化、Sitemap、RSS Feed、Open Graph

## 📁 專案結構

```text
├── .github/workflows/
│   └── deploy.yml               # 推送 main 後自動部署到 GitHub Pages
├── public/
│   ├── fonts/setofont/          # 自動產生的字型子集 (setofont-subset.woff2)
│   ├── favicon.*、apple-touch-icon.png
│   └── robots.txt
├── scripts/
│   └── subset-font.mjs          # 掃描網站文字並產生字型子集
├── src/
│   ├── assets/                  # 圖片素材
│   │   └── fonts/               # Setofont 完整原始檔 (不直接提供給瀏覽器)
│   ├── components/              # Astro 元件
│   │   ├── Header.astro         # 導覽列 + Logo
│   │   ├── Footer.astro         # 版權 + 陪伴天數計時器
│   │   ├── BaseHead.astro       # HTML head + 字體預載
│   │   ├── ReadingContent.astro # 共用正文、展開式目錄與程式碼複製
│   │   ├── TableOfContents.astro # 桌面側欄目錄與目前章節標示
│   │   ├── BookSpine.astro      # 書架上的書背
│   │   ├── TagGraph.astro       # 首頁的標籤關聯圖 (筆記 + 專案)
│   │   ├── Timeline.astro       # 關於頁的經歷時間軸
│   │   ├── FormattedDate.astro  # 繁中日期格式化
│   │   └── HeaderLink.astro     # 導覽連結 (含 active 狀態)
│   ├── content/
│   │   ├── blog/                # 筆記文章 (.md/.mdx)
│   │   ├── projects/            # 專案作品 (.md/.mdx)
│   │   └── library/             # 藏書與閱讀心得 (.md/.mdx)
│   ├── layouts/
│   │   ├── BlogPost.astro       # 筆記詳細頁版型
│   │   ├── ProjectLayout.astro  # 專案詳細頁版型
│   │   └── BookLayout.astro     # 閱讀心得頁版型
│   ├── pages/
│   │   ├── index.astro          # 首頁
│   │   ├── about.astro          # 關於頁
│   │   ├── 404.astro            # 找不到頁面
│   │   ├── rss.xml.js           # RSS Feed
│   │   ├── blog/
│   │   │   ├── index.astro      # 筆記列表
│   │   │   └── [...slug].astro  # 筆記詳細頁
│   │   ├── projects/
│   │   │   ├── index.astro      # 專案列表
│   │   │   └── [...slug].astro  # 專案詳細頁
│   │   └── library/
│   │       ├── index.astro      # 秘密書架 + 搜尋
│   │       └── [...slug].astro  # 閱讀心得頁
│   ├── styles/
│   │   └── global.css           # 全域樣式 + 設計變數
│   ├── consts.ts                # 站點常數
│   └── content.config.ts        # 內容集合 Schema
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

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
| `npm ci` | 依 lockfile 安裝依賴 |
| `npm run font:subset` | 依目前網站文字重新產生 Setofont 子集 |
| `npx astro dev --background` | 背景啟動開發伺服器 (localhost:4321) |
| `npx astro dev stop` | 停止背景伺服器 |
| `npx astro dev status` | 查看背景伺服器狀態 |
| `npx astro dev logs` | 查看背景伺服器日誌 |
| `npm run build` | 自動更新字型子集，再建構至 `./dist/` |
| `npm run preview` | 本地預覽建構結果 |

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
tags: ["Astro", "TypeScript"]
status: "已完成"  # 已完成/進行中/維護中/封存
github: "https://github.com/..."  # 可選
demo: "https://demo.example.com"  # 可選
heroImage: ./cover.jpg            # 可選
updatedDate: 2026-07-23          # 可選
---
```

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
- 目錄收錄 `##` 與 `###`。筆記與專案在 1280px 以上顯示側欄，其餘寬度使用可展開目錄；閱讀心得一律使用可展開目錄。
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

新增文章後若要立即在開發模式確認新字元，可先執行：

```powershell
npm run font:subset
npx astro dev --background
```

## 🎨 設計系統

```css
--bg: #fdfbf7;        /* 暖米白背景 */
--fg: #2d2a26;        /* 主文字色 */
--muted: #8a847c;     /* 次要文字 */
--border: #efe8e0;    /* 分隔線 */
--accent: #d4a5a5;    /* 粉灰玫瑰強調色 */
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
