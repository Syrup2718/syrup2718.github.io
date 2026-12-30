---
title: '從 0 開始到發布第一個 PR！'
description: '你也覺得那隻鯊魚很可愛吧！'
pubDate: 'Dec 29 2026'
heroImage: '../../assets/blog-placeholder-7.jpg'
tags: ['Github', 'Pull Request', '筆記']
---

> 你也想要那隻可愛的鯊魚嗎
> 來這裡就對了！

## 所以說 PR 是什麼呢？
PR 全稱 Pull Request（拉取請求），就是把你自己寫的程式碼，丟到其他人的程式碼內，別人審核過後，如果沒問題就會 merge 就是把你的程式碼合併進來，這樣就算是成功成為貢獻者！

通常我們要怎麼開始呢，最簡單的方法就是，最好的方法就是從你平常有在使用的專案去下手，去提出功能上的建議，又或是 bug 的修復，另外一種呢，就是透過尋找 issue，也就是別人發出來的問題，若是帶有 good first issue 的標籤，就代表這應該很適合第一次入手！

## 目標選定後呢？
當你選擇完後，首先要先確定他的貢獻方法（CONTRIBUTING.md），另外確定一下有沒有人接取過，又或者已經被完成了，也可以直接在下面留言問，如果你被分配到了，那就代表可以開始處裡！

接下來呢，第一步就是要 fork 到你自己的 repo 內，接著就 clone 下來，另外還要記得連結更新的回去。

```shell
git clone <自己的連結.git>
cd <repo>
git remote add upstream <別人的連結.git>
git remote -v #check
```

同步原作者的程式碼（通常剛fork的話就一定會是最新版）
```shell
git switch main
git fetch upstream
git merge --ff-only upstream/main
git push origin main
```

接下來就可以根據需求開始修改程式碼了！

## 改好後呢？
都你都改完以後，可以先使用以下指令來確定看看。

```shell
git status
git diff --check
git diff
```

如果確認都沒有問題後，就可以準備丟到 github 上了。

```shell
git add <file>
git diff --cached --stat #檢查差異
git commit -m "內容"
git push -u origin <branch>
```

上傳之後應該就會出現在在你自己的 github repo 內啦，接下來就要開一個拉取請求（Pull Request），然後根據要求去撰寫內文，好了後就完成啦！

推薦的網站: https://radar.tanbirramim.com/ 
