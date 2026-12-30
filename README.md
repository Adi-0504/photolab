# Shizuka Photo

（原名 photolabs）

**免費線上修圖，Lightroom 風格，照片不上傳：https://shizuka-photo.vercel.app**

功能介紹與教學：https://shizuka-photo.vercel.app/about.html

圖庫／修圖／列印／網頁四個模組，非破壞性編輯、RAW 解碼、局部編輯與高品質匯出，照片只在你的瀏覽器裡處理、不上傳伺服器。AI 只用於放大，其餘皆為傳統演算法。

原創獨立專業修圖應用，整合 Lightroom + Lightroom Classic 的功能集概念（非 Adobe 產品，未使用 Adobe 程式碼/素材）。AI 只用於放大；遮色片、修復、降噪、HDR、全景皆為傳統演算法。

## 開啟方式
需要用本機伺服器開啟（RAW WASM Worker 與 PWA 需要 http）：
```
cd photolabs
python3 -m http.server 8765
# 瀏覽器開 http://127.0.0.1:8765/
```
或部署到任何靜態空間。目錄存在瀏覽器 IndexedDB，照片不會上傳任何伺服器。

## 介面
單一面板（不分左右）：桌面單一側欄、手機單一底部抽屜，調滑桿時照片保持可見。頂欄有上一步、下一步、整個重設（可上一步還原）。

## 模組
圖庫／修圖／列印／網頁，功能對照與限制見 `feature-checklist.md`。

## 技術
- 非破壞性編輯：設定與原圖分離，歷史/快照/虛擬副本/預設集
- RAW：LibRaw 0.22.1 WASM（vendor/libraw，LGPL/CDDL，獨立檔案）真解碼，失敗降級內嵌預覽並標示
- TIFF：UTIF.js（MIT）
- 預覽畫質：修圖面板可選 360p/720p/1080p/2K/4K（預設 1080p），拖曳與放開都用所選畫質。匯出視窗可選畫質 原圖/360p/720p/1080p/2K/4K/自訂長邊，pica Lanczos3 從全尺寸渲染縮放，小圖放大到所選尺寸並傳統銳化，視窗顯示原圖尺寸與實際匯出尺寸。匯入原檔完整存 IndexedDB，匯出從原檔渲染，不經預覽或縮圖。縮圖用 pica 9.0.1 Lanczos3（MIT，vendor/pica.min.js 本地打包，授權見 vendor/LICENSE-pica.txt），傳統重採樣、無 AI 放大。v14 自適應放大：先分析亮度、噪點、邊緣、平坦色、膚色與文字特徵，夜景/低光強色度降噪，文字/插畫保留邊緣與平坦色，人像保護膚色，日光/風景保留細節；極端編輯有高光陰影滾降、飽和色域軟壓縮、銳化光暈上限與平滑區抖動防色階斷層
- 圖示：Lucide（ISC License，lucide-static v1.96.0），SVG 路徑本地打包於 app.js，離線可用；授權全文見 `vendor/LICENSE-lucide.txt`。介面不使用 emoji。
- EXIF、PDF 產生、TIFF 編碼、像素管線皆自寫
- PWA：manifest + service worker，可安裝、離線

## 測試
`node tests/unit-test.mjs`（11 項管線/遮色片單元測試）；UI 與 RAW 實測紀錄見 feature-checklist.md，截圖在 tests/。

## 線上版
- 部署別名：https://photolabs-akaidady2020-7696s-projects.vercel.app
- GitHub repo：https://github.com/Adi-0504/photolab
- Live：https://shizuka-photo.vercel.app

## MCP
- Endpoint：https://photolabs-mcp-studio.akaidady2020.workers.dev/mcp （OAuth 允許式，Cloudflare Worker，免費）
- 工具：photolabs_info、list_presets、get_preset、image_info、apply_adjustments、apply_preset、resize_quality
- 伺服器端 JPEG/PNG，輸入上限 10MB、處理上限 8MP；RAW 用網頁版。傳統演算法，無 AI。
