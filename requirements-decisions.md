# 需求與技術決策（REA 研究轉譯）

## REA 證據（實際執行）
- 參考：LibRaw 開源專案（CDDL/LGPL 雙授權，只看架構、未抄程式碼）
  - `git clone --depth 1 https://github.com/LibRaw/LibRaw /tmp/LibRaw-rea` → exit 0，HEAD a8f6488f4403ea3bd8d7ec6b16e904b2e82b89b3
- REA 7.2.0（`~/workspace/rea/node_modules/.bin/rea --version` → 7.2.0，exit 0），先讀 REA skill
- `rea import-reference-source /tmp/LibRaw-rea --detail summary --outline-depth 2 --json` → exit 0
  - 253 entries（227 files / 26 dirs，全 hashed，parse_failures 0），known_bytes 3,199,968
  - manifest_id hsm_be8e5954…，graph_sha256 c39544b5…，inventory_state partial、relationships 0
  - 誠實上限：REA 對 C++ 只做 inventory/outline，不建語意圖
- `rea analyze /tmp/LibRaw-rea --detail summary --json` → exit 0，但 relevant_files 僅 9（文件 HTML）、
  parsed_javascript_files 0、findings 0，evidence_id ev_fe8061e0…；analyze 是 JS/Electron 路徑，
  對 RAW 管線無證據力，不作架構依據
- 架構盤點：src/ 分層 decoders 19、metadata 24、demosaic 6、preprocessing 4、postprocessing 7、
  tables 4、write 4；libraw/ 公開 header 7 個

## 轉譯決策（已落實於photolabs）
- RAW 管線順序：identify → metadata → unpack → 黑階/線性化 → WB 乘數+色彩矩陣 → demosaic →
  高光處理 → 色彩空間 → tone/gamma → 裁切/方向 → 8-bit 輸出（LibRaw WASM 執行，Worker 內）
- 資料模型分離：影像本體 / 色彩資料 / 尺寸 / metadata / 輸出參數各自獨立；編輯參數不混入解碼結果
- 非破壞性：解碼結果快取與 edit recipe（版本化 JSON 設定檔）分離；滑桿只重跑像素管線，不重解 RAW
- 像素管線順序：WB → 曝光 → tone（亮部/陰影/白色/黑色）→ 對比/曲線 → HSL/色彩分級 →
  遮色片局部 → 銳化/降噪 → 暗角/顆粒 → 輸出 sRGB
- 目錄：內容 hash 識別資產、recipe 與原檔分離、縮圖金字塔、metadata 索引
- 格式支援逐一標示（實測 CR2/TIFF；其餘依 LibRaw 未逐一驗證），不宣稱全格式
- 色彩矩陣授權敏感：不抄 LibRaw tables；未知機型降級標示（內嵌預覽模式）
- 無 AI（Adi 指示）：遮色片/修復/降噪/HDR/全景全傳統演算法，無模型下載
