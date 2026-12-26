# 競賽獎狀

將獎狀圖片放在這個資料夾，檔名（不含副檔名）對應 `src/pages/about.astro` 的 `awardItems.id`。
支援小寫副檔名 `.jpg`、`.jpeg`、`.png`、`.webp`，每項比賽放一張，請勿重複使用不同副檔名。

| 比賽 | 檔名範例 |
| --- | --- |
| 2026 智慧創新暨跨域整合 | `2026-smart-innovation.jpg` |
| 2025 TDK | `2025-tdk.jpg` |
| 2025 校園設計 | `2025-campus-design.jpg` |
| 2024 TDK | `2024-tdk.jpg` |
| 2023 數位孿生 | `2023-digital-twin.jpg` |
| 2020 Scratch | `2020-scratch.jpg` |
| 2020 智慧機器人 | `2020-robot.jpg` |
| 2019 BrainGo | `2019-braingo.jpg` |
| 2018 Scratch | `2018-scratch.jpg` |

圖片會由 Astro 產生預覽與大圖，保留完整比例。列表維持純文字，不加圖片圖示；各項目皆支援預覽與點擊開啟。
尚無圖片時，浮框與大圖視窗會顯示圖片圖示、「獎狀被我吃掉啦！」及顏文字 `૮◍⁰ᯅ⁰◍ა`；開發模式與正式建構行為相同。

操作：桌面滑過或聚焦可預覽、點擊或 Enter 開啟大圖；手機點擊開啟。按 Esc、關閉按鈕或點擊背景關閉大圖。
