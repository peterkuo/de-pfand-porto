# de-pfand-porto 專案交接

## 施工前查核與適用條件

- 查核日期：2026-12-26
- 規範基準：`webapp-kit` 之 `AGENTS.md`、`languages.md`、`publishing.md`、`docs/TASTE.md`、`docs/KNOWLEDGE.md`（專案啟動依使用者全權授權方案 B 執行）。
- **地區分類（ISO 3166-1 alpha-2：`DE`）**：依 `languages.md` 歸類為 **(A) 硬法規／硬格式地區限定 App**，公開清單 `webApps` 標註 `data-region="DE"`。
- **語系適用例外（Beta）**：依 `languages.md`「(A) 類硬地區限定 App 免硬翻 18 語系 UI 豁免條款」，目前 `v001 · Beta` 僅提供 `de` 與 `en` 介面語系（未支援首選語系安全回退至 `en`）；`tools/directory-names.json` 仍維持完整 18 語系簡短名稱。
- 目標裝置：全裝置（手機 `390×844` 單手直覺輸入 + 桌機 `1280×800` 同步計算）；無須特殊感測器或 Siri 捷徑；離線單檔完整可用。

## 檔案分工與資費基準

- `index.html` / `style.css` / `app.js` / `locales.js`：純靜態尺寸重量匹配引擎與介面。
- 資費常數（Stand 2025/2026 DE Inland）：
  - Deutsche Post：`Standardbrief` (0,95 €), `Kompaktbrief` (1,10 €), `Großbrief` (1,80 €), `Warensendung / BüWa 1000` (2,70 €), `Maxibrief` (2,90 €), `Warensendung 2000` (3,55 €)。
  - DHL：`Päckchen S` (4,19 €), `Päckchen M` (5,19 €), `Paket bis 2 kg Online` (6,19 €), `Paket bis 5 kg` (7,69 €), `Paket bis 10 kg` (10,49 €), `Paket bis 20 kg` (18,99 €), `Paket bis 31,5 kg` (23,99 €)。
- 資料保存：`localStorage` 僅存 `de-pfand-porto.language` 與 `de-pfand-porto.state`（`schemaVersion: 1`），嚴格使用 `getItem` / `setItem` / `removeItem` 包於 `try/catch` 以確保 `tools/history.mjs` 歷史單檔隔離機制相容。

## 預覽編號與 Beta 標記

- 版本號：`version.js` 為 `v001`，頁首顯示 `v001 · Beta by TaiOne`。

## 正式站瀏覽統計與清單狀態

- GoatCounter 限定 `https://peterkuo.github.io/de-pfand-porto/`，排除離線、本機與私人參數。
- 公開清單：`data-region="DE"`，使用 `publish-app.mjs de-pfand-porto --publish --queue` 投遞至 `webApps` 佇列待批處理。

## 本機預覽、測試與發布指令

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/smoke.mjs
node ../webapp-kit/tools/stability-lint.mjs de-pfand-porto
node ../webapp-kit/tools/stability-smoke.mjs de-pfand-porto
```

## 已測項目與待辦

- 已知權限限制：本機 GitHub CLI token 具 `repo` scope 但未含 `workflow` scope，故首版未推送 `.github/workflows/verify.yml`（Pages 採 `main` 根目錄內建靜態部署，不影響線上運作；本地與共用庫自動化驗收皆已全數通過）。
- 待實機確認：iOS Safari / Android Chrome 加入主畫面與真實使用體驗，以及 2027 年起 Deutsche Post / DHL 資費若調整（如 Päckchen S 規格異動）時更新常數表。
