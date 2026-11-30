# 旅行手冊模板 v1（固定紙感風格）

## 已建立的三個空間

1. **原本福岡**：[`/`](./)　既有公開網址與原本打卡功能不改動。
2. **福岡獨立存檔**：[`/trips/fukuoka-2026/`](./trips/fukuoka-2026/)　複製當前完整網站、CSS、JS、交通和所有圖片；未來改共用模板不影響這一版。
3. **旅行書庫**：[`/trips/`](./trips/)　長期存放不同城市旅程與新模板入口。

另外有 **福岡資料版預覽**：[`/trips/fukuoka-2026/template-view.html`](./trips/fukuoka-2026/template-view.html)。
它將福岡現有 7 天、53 個站點、10 張照片、10 項提醒整理成資料檔，套進同一套新旅程模板。
此版是模板功能驗證，不會取代福岡正式頁面的圖文排版。

## 未來新增旅程（不需要重新設計網站）

在專案根目錄執行：

```sh
node scripts/new-trip.mjs osaka-2027 "大阪之旅"
```

建立後只需要做以下內容更新：

- `trips/osaka-2027/trip-data.js`：改地點名稱、日期、每日行程、提醒、飯店、景點、交通、查核來源及照片路徑。
- `trips/osaka-2027/assets/`：放這趟旅行自己的照片，例如 `assets/day1.jpg`，資料的 `photos[].src` 填 `./assets/day1.jpg`。
- `trips/catalog.json`：工具已新增一筆，將「日期待填」和描述改成實際內容。

然後將新檔案提交到 GitHub `main`，網址會是：

```
https://zhanbin8223-crypto.github.io/fukuoka-guidebook/trips/osaka-2027/
```

不需要改 `template/guide.css`、`template/guide.js`、`trips/<城市>/index.html`。

如果不用指令，也可以把 `trips/_starter/index.html` 與 `trips/_starter/trip-data.js` 複製到新的城市資料夾，修改資料中的 `id`，再把該旅程加入 `trips/catalog.json`。

## 資料檔結構

`window.TRIP_DATA = { ... };`，內含：

| 欄位 | 作用 |
|---|---|
| `id` | 每趟唯一代號，也用於區隔瀏覽器的打卡和備註；**不能沿用別趟** |
| `title`, `subtitle`, `startDate`, `endDate` | 封面資訊 |
| `reminders[]` | 預訂提醒；勾選後下移、淺灰；支援相關連結 |
| `days[]` | 日期、主題、當天亮點、住宿、照片 |
| `days[].stops[]` | 時間、類別、名稱、備註、選用或備案 |
| `stops[].transit` | 起終點、車種、步驟、易混淆提醒、官方來源、查核限制 |
| `days[].choice` | 同一天需要二選一時，可設定選項 |
| `photos[]` | 本旅程圖片檔名、替代說明與圖片註解 |

重要規則：每個 `stops[].id` 在整趟旅行必須唯一；`transit.to` 填下一個行程 ID，當日最後一站用 `null`，切勿直接接到隔天。變更選用／備案時，網站提示使用者重新確認轉乘，不會編造實際班次。

頁面保留紙色、襯線標題、細分隔線、景點打卡在左、放大的文字備註在右。這些集中由 `template/guide.css` 管理，新城市通常不用動它。

## 如何避免互相覆蓋

- 每趟旅行都有不同資料夾；GitHub Pages 靜態呈現，不依賴付費伺服器。
- 完成／備註資料存放在當下裝置的瀏覽器儲存空間，以 `id` 區隔；不同手機**不會自動同步**，可用匯出／匯入 JSON 移轉。
- **福岡原版與福岡存檔**使用同一個舊版儲存 key，因為它們代表同一趟旅程；**福岡資料版預覽**則使用獨立 key，不會改寫原版紀錄。
- 新模板是共用檔案，未來如果修改 `template/guide.css` 或 `template/guide.js`，其他採用模板的新旅程會一起變動；已獨立封存的福岡原版**不受影響**。
- 若未來要將其他旅程也永久封存成完全獨立樣式，可再複製該版的 CSS 與 JS 到自己的旅程資料夾。

## 測試與限制

```sh
node --test tests/route-logic.test.cjs tests/site-integration.test.cjs tests/template-architecture.test.cjs
```

既有網站的原版版面與功能不由新模板重寫。範本沒有串接即時車次、地圖開放 API、雲端同步或自動訂房；交通仍需要旅人核對官方資料。外部圖片與字型可能需要網路。

## 每日照片背景

新版共用模板在每一天的標題區，用當天第一張照片作為 **低透明度背景（約 17%）**。這是旅遊手帳風格的淡色圖片，不是覆蓋整個行程的背景，所以備註仍能清楚閱讀。當天沒有照片則保留原紙色。想指定其他照片，可在該天資料新增 `"background": "./assets/背景檔.jpg"`；填 `"background": "none"` 可停用。

## Google 行事曆：新增與修改

入口：`/template/calendar.html?trip=fukuoka-2026`，也可以從旅行書庫或新版模板的每個行程點開啟。原本福岡主站工具列也放了行事曆入口。

- **免授權**：填好事件標題、日期、開始、結束時間後，可按「預填到 Google 行事曆」；要在 Google 畫面親自確認並儲存，網站不會假裝已同步。
- **網站內新增／修改**：需要你自己的 Google Cloud OAuth **Web client ID**。啟用 Google Calendar API、設定 OAuth 同意畫面與測試使用者，Authorized JavaScript origin 設為 `https://zhanbin8223-crypto.github.io`。用戶端 ID 可以填到網站（儲存於自己瀏覽器），**不要提供密碼、Client Secret**。詳細見 [Google 官方 JavaScript 快速入門](https://developers.google.com/workspace/calendar/api/quickstart/js)。
- OAuth 授權範圍是 `calendar.events`。存取權杖僅在目前瀏覽器頁面的記憶體中，沒有寫入 GitHub 或 localStorage。
- 連接後會讀取本趟旅遊期間的既有事件；選中並載入某筆既有事件才允許修改，避免重複建立。按新增、修改前都會再詢問確認。全天、跨日、重複或有其他受邀者的特殊事件，會要求改在 Google 日曆直接處理。
- 事件日期／時間皆以 **Asia/Tokyo 日本當地時間** 編輯；從台灣出發的航班時間不會自動套成日本時間，以免錯排。沒有精確時間的景點需自行先補完。
- 若你只在 ChatGPT 連接了 Google Calendar，**這不代表公開 GitHub Pages 網站自動取得同一份 Google 授權**；網頁仍要用你自己的 OAuth 用戶端 ID 取得同意後才能直接寫入。
- 已在 Google Calendar 中的機票、飯店與餐廳訂位不會自動複製或修改。此功能沒有雙向背景同步，不會在你不在網頁時自動改動事件。

