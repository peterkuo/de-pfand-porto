# de-pfand-porto 專案規則

此為獨立的 GitHub Pages Web App。先讀全域指示指定的共用庫，或相鄰的 ../webapp-kit/AGENTS.md 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

- 每次施工先依共用開工流程檢查規範更新。已登記時從共用庫執行 `node tools/audit.mjs changes de-pfand-porto`，核對收件匣和適用範圍。無可靠基準時重讀完整原文。再按固定順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`（**必先完整讀完第一層「願景／憲法／真人原話」與第二層「給人看的技術真相」，絕不擅改真人原話與憲法**）、`docs/RIGHTS.md` 和 Git 工作區；預設嚴格隔離不讀其他專案。保留既有修改。討論定案、出現隱性技術取捨、解坑或換題時依共用庫 `docs/KNOWLEDGE.md` 自動記錄重點並定期壓縮；使用者說「`收尾`」時依共用庫標準收尾 SOP 一次完成交接、知識更新、未提交盤點、釋鎖與共通規範建議。新偏好依共用流程維護，不在多個專案重複改寫。
- 只有本產品負責窗口可依授權改本產品。直接討論、指定文件化、疑慮、取捨與回顧依共用庫的私人工作紀錄規範辦理。先累積的事項待確認後才施工。跨案問題回報，不代改其他 App。
- App 交付內容修改後先核對 origin/main，第一次預覽前執行 `node tools/prepare-preview.mjs` 編下一版並建置單檔，再跑 `node --test tools/verify.mjs` 及產品測試，確認離線檔與來源同步。用 `node tools/preview.mjs` 預覽。提供預覽後依當次授權決定本機提交、GitHub 推送與公開目錄投遞。
- 明確同意 Git 與 GH 後才依共用流程存檔並發布。乾淨的 main 使用 `node tools/publish.mjs` 或共用庫 `node tools/publish-app.mjs de-pfand-porto --publish --queue`，只核對並使用已預覽的版號，不再加一。

## 本專案特有需求與地區分類例外

- **地區分類（ISO 3166-1 alpha-2：`DE`）**：本工具屬於 `webapp-kit/languages.md` 定義之 **(A) 硬法規／硬格式地區限定 App**（僅適用德國境內 Deutsche Post Brief／Warensendung 與 DHL Päckchen／Paket 2025/2026 國內資費與尺寸重量規格）。公開目錄 `webApps` 須標記 `data-region="DE"`。
- **介面語系例外（Beta 期）**：依 `webapp-kit/languages.md`「(A) 類硬地區限定 App 免硬翻 18 語系 UI 豁免條款」，目前（`v001 · Beta`）產品內文 UI 僅提供德國當地主語系（`de`）與英文（`en`），其餘不支援首選語系安全回退至 `en`；公開清單 `tools/directory-names.json` 仍維持完整 18 語系簡短名稱（含 DE 地區標註）。轉正式版前再評估是否補齊 18 語系介面或維持雙語登記。
- **純本機試算與免責聲明**：結果區與「？」說明頁均須標示「僅供本機試算參考（2025/2026 DE 國內資費），非正式法律／合約依據，以 Deutsche Post / DHL 最新官方價目與 AGB 為準」。
