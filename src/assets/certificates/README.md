# 證照證書照片

將圖片放在這個資料夾，檔名（不含副檔名）對應 `src/pages/about.astro` 的 `certificateItems.id`。
支援小寫副檔名 `.jpg`、`.jpeg`、`.png`、`.webp`，每項證照放一張，請勿重複使用不同副檔名。

| 證照 | 檔名範例 |
| --- | --- |
| 氣壓丙級技術士 | `pneumatics-class-c.jpg` |
| SOLIDWORKS CSWP | `solidworks-cswp.jpg` |
| IPAS 資安工程師 初級 | `ipas-cybersecurity.jpg` |
| 圍棋 四段 | `go-4dan.jpg` |
| 圍棋裁判 丙級 | `go-referee-class-c.jpg` |

圖片由共用的 `AwardList.astro` 產生預覽與大圖，保留完整比例；證照圖片與競賽獎狀分開管理。
沒有照片時，開發模式與正式版都會顯示圖片圖示、「證照被我吃掉啦！」及顏文字 `૮◍⁰ᯅ⁰◍ა`。
列表維持純文字；桌面滑過或聚焦可預覽，點擊或 Enter 開啟大圖；手機使用點擊。
按 Esc、關閉按鈕或點擊背景可關閉大圖。
