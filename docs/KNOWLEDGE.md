# de-pfand-porto 專案知識庫

> 最後壓縮日期：2026-12-26
> 本檔為 `de-pfand-porto` 專案專屬知識（純標準 Markdown、隨專案 Git 保存；建議 ≤ 150 行）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

> 僅在使用者明確拍板後才可增修或廢止；壓縮時不得自動刪除或改寫。任何 AI 接手前必先完整閱讀此區。

### 專案願景與「為什麼要做」
- 讓在德國生活或寄件的使用者只需輸入長寬高（mm）與重量（g），一秒离线比對最省錢且合規的 Deutsche Post / DHL 國內郵資級距。

### 🏛️ 不可動憲法原則
- 歸類為 **(A) 硬法規／硬格式地區限定 App（`DE`）**，公開目錄標記 `data-region="DE"`。
- 100% 本機零上傳、零外部 CDN、離線單檔 `offline.html` 完整可用。
- 必須明確標示資費適用年度（2025/2026 DE Inland）與「僅供試算參考」免責聲明。
- 嚴守 `TASTE.md` 無印良品式實體工具極簡美學：無廉價 emoji 按鈕、等寬數字防抖動、手機單手直覺操作。

### 🗣️ 真人關鍵原話摘錄
- `2026-12-26`：「Matches mm dimensions and gram weight to exact Deutsche Post / DHL tiers (Standard/Kompakt/Groß/Maxibrief, BüWa, Päckchen S/M, Paket) cleanly offline.」

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- `2026-12-26`｜資費年度時效（2025/2026 vs 2027）｜目前內建為 Deutsche Post / DHL 2025–2026 德國國內資費（含 2025-07 起 Warensendung 2,70 €／2000g 3,55 €，以及 Paket 2kg Online 6,19 €、Paket 5kg 7,69 €）；據公開消息 2027-01 起 DHL 部分 Päckchen S 規則將調整，屆時需人工核對官網後於 `app.js` 的 `TIERS` 常數表更新並升版。
- `2026-12-26`｜雙語系豁免（Beta）｜本版 `v001 · Beta` 依 `(A)` 類豁免僅內建 `de` 與 `en` 介面語系（未支援語系回退 `en`），`tools/directory-names.json` 仍填齊 18 語系名稱。

## ⭐ 第三層：核心決策與踩坑解法

### 關鍵決策（為何這樣做）
- `2026-12-26`｜自動旋轉維度（`L ≥ B ≥ H`）＋ `L ≥ 1,4 × B` 檢查｜使用者常隨手對調長寬高順序，自動降序排列可避免誤判；同時保留 `Standardbrief`／`Kompaktbrief` 的 `1,4×` 長寬比檢核並顯示具體未通過原因。
- `2026-12-26`｜保留 Warensendung (BüWa) 與 Tracking 兩顆切換鈕｜BüWa 比 Maxibrief 便宜但僅限商品／書籍且無信件內容，Tracking 篩選則針對二手買賣寄件需求，兩者合計覆蓋 80% 寄件篩選情境且不增加主畫面負擔。

### 踩坑與解法（防重踩）
- `2026-12-26`｜`tools/history.mjs` 靜態隔離檢查｜`fixedHTML()` 會禁止程式碼中出現 `getItem/setItem/removeItem` 以外的 `localStorage` 字樣（包含註解與 `.clear()`）；實作時須嚴格限定僅呼叫該三個方法，測試清理交由外部測試環境。

### 🚫 故意不做／已否決方案（Anti-Patterns）
- `2026-12-26`｜暫不納入國際郵資（EU/Welt）與 Sperrgut 複雜加成｜維持 80/20 主畫面焦點，避免數十種國家分區表格壓垮行動端首屏可讀性。

## 📥 第四層：近期討論收件區（待壓縮）

（目前無）
