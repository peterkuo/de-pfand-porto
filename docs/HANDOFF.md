# de-pfand-porto 專案交接

## 施工前查核與適用條件

- 查核日期：2026-12-26
- 規範基準：`webapp-kit` 之 `AGENTS.md`、`languages.md`、`publishing.md`、`docs/TASTE.md`、`docs/KNOWLEDGE.md`。
- **地區分類（ISO 3166-1 alpha-2：`DE`）**：依 `languages.md` 歸類為 **(A) 硬法規／硬格式地區限定 App**，公開清單 `webApps` 須標記 `data-region="DE"`。
- **語系適用例外（Beta）**：依 `languages.md`「(A) 類硬地區限定 App 免硬翻 18 語系 UI 豁免條款」，目前 `v001 · Beta` 僅提供 `de` 與 `en` 介面語系（未支援首選語系安全回退至 `en`）；`tools/directory-names.json` 仍維持完整 18 語系簡短名稱（含 DE 標註）。
- 目標裝置：全裝置（手機 `390×844` 單手直覺輸入 + 桌機 `1280×800` 同步計算）；無須特殊感測器或 Siri 捷徑；離線單檔完整可用。

## 檔案分工與資費基準

- `index.html` / `style.css` / `app.js` / `locales.js`：純靜態尺寸重量匹配引擎與介面。
- 資費常數（Stand 2025/2026 DE Inland）：
  - Deutsche Post：`Standardbrief` (0,95 €)、`Kompaktbrief` (1,10 €)、`Großbrief` (1,80 €)、`Warensendung / BüWa 1000` (2,70 €)、`Maxibrief` (2,90 €)、`Warensendung 2000` (3,55 €)。
  - DHL：`Päckchen S` (4,19 €)、`Päckchen M` (5,19 €)、`Paket bis 2 kg Online` (6,19 €)、`Paket bis 5 kg` (7,69 €)、`Paket bis 10 kg` (10,49 €)、`Paket bis 20 kg` (18,99 €)、`Paket bis 31,5 kg` (23,99 €)。
- 資料保存：`localStorage` 僅存 `de-pfand-porto.language` 與 `de-pfand-porto.state`（`schemaVersion: 1`），嚴格使用 `getItem` / `setItem` / `removeItem` 包於 `try/catch` 以相容 `tools/history.mjs` 隔離檢查。

## 預覽編號與 GitHub 發布狀態

- **版本狀態**：`v001 · Beta`（`version.js` 為 `const RELEASE = 'v001';`，頁首顯示 `v001 · Beta by TaiOne`）。
- **GitHub 儲存庫**：`https://github.com/peterkuo/de-pfand-porto`（Public，`main` 分支）
- **GitHub Pages**：`https://peterkuo.github.io/de-pfand-porto/`（`main` `/` 根目錄部署）
- **公開目錄同步**：已透過 `publish-app.mjs de-pfand-porto --publish --queue` 投遞至 `directory_queue`（待 `webApps` 公關批次 `flush` 補登，須帶 `data-region="DE"` 與 `Beta` 標記）。
- **統計**：GoatCounter 限定 `https://peterkuo.github.io/de-pfand-porto/`，排除離線、本機與私人參數。

## 本機預覽、測試與發布指令

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/smoke.mjs
node ../webapp-kit/tools/stability-lint.mjs de-pfand-porto --strict
node ../webapp-kit/tools/stability-smoke.mjs de-pfand-porto
```

## 已測項目與待辦

- 已測項目（2026-12-26）：
  - `node --test tools/verify.mjs`：19/19 PASS（含 `de`/`en` 語系回退、Deutsche Post & DHL 2025/2026 尺寸重量與 1.4× 比例檢核、`offline.html` 單檔、SW 快取隔離、GoatCounter 隱私隔離、零孤兒控件）。
  - `stability-lint.mjs de-pfand-porto --strict`：PASS（0 error, 0 warn）。
  - `stability-smoke.mjs de-pfand-porto`：PASS（5/5 gates）。
  - 無頭瀏覽器 Edge CDP 實測：桌面 `1280×800` 與手機 `390×844` 零溢位、零遮擋、首屏完整容納核心結果與輸入區、`file://offline.html` 互動正常。
  - 線上 Pages 驗證：`https://peterkuo.github.io/de-pfand-porto/` `index.html` / `version.js` / `offline.html` HTTP 200 且版號 `v001` 一致。
- 已知限制：本機 `gh` CLI token 具 `repo` scope 但未含 `workflow` scope，故首版未推送 `.github/workflows/verify.yml`（Pages 採 `main` 根目錄靜態部署，不影響線上運作）。
- 待實機確認：iOS Safari / Android Chrome 加入主畫面與真實操作，以及 2027 年起 Deutsche Post / DHL 資費若調整時更新 `app.js` 的 `TIERS` 常數表；轉正式版前依 `PERSONA-QA.md` 進行黑盒驗貨與補齊 18 語系（若適用）。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
