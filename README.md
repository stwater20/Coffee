# Brew Island

[繁體中文](https://coffee.sectools.tw/) · [English](https://coffee.sectools.tw/en/)

以手動操作或自動示範練習七種咖啡沖煮方式，另有[咖啡機與器具圖鑑](https://coffee.sectools.tw/gear/)和[台灣咖啡旅行](https://coffee.sectools.tw/taiwan/)。咖啡師小葵預設開啟。點選導覽列的女僕頭像可切換，瀏覽器會記住選擇。

## 本機開發

使用 Node.js 22.12 以上，無需安裝套件。從儲存庫根目錄執行

```sh
node src/build.mjs
node src/check.mjs
python3 -m http.server 8654 --bind 127.0.0.1 --directory docs
```

以瀏覽器開啟 [本機預覽](http://127.0.0.1:8654/)。靜態檔案使用根目錄網址，直接用檔案瀏覽器開 HTML 無法載入完整網站。

- `src/recipes.mjs` 存放沖煮配方。示範流程採加速時間，指南中的計時器才是實際沖煮長度。
- `src/features.mjs` 存放產區、器具及資料來源。`src/build.mjs` 與 `src/seo.mjs` 產出兩種語言的 HTML、配方結構化資料、網站地圖與 404。
- `src/motion.mjs` 為主圖和器具縮圖疊加 SVG 動畫，也繪製四款咖啡機。`docs/motion.css` 控制動作，系統開啟「減少動態效果」時會顯示靜態插畫。
- `docs/site.js` 管理互動與音效，`docs/illustrations.js` 繪製 SVG，`docs/aoi.js` 存放角色台詞。音效、助手設定與計時狀態保存在使用者瀏覽器，沒有伺服器端帳戶。
- [插畫提示詞](ARTWORK.md)與[字型授權](docs/fonts/)隨專案附上。繁中標題用字有做子集化，新增字元時可更新 Noto Serif TC 900 字型子集。
- 推送到 `main` 時請一併提交產出的 `docs/`。GitHub Pages 直接發布該資料夾，`docs/CNAME` 連到 `coffee.sectools.tw`。

## 驗證

`node src/check.mjs` 檢查語系對照、標題、canonical、站內連結與錨點、社群縮圖、結構化資料、角色提示和動畫座標。瀏覽器中另測試語言切換、女僕模式、示範暫停、手動完成、計時器與窄螢幕。
