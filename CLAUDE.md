# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 語言規則

- 所有回覆、程式註解一律使用**繁體中文**

## 開發指令

- `npm start` 或 `npm run dev`：啟動開發伺服器（自動開啟瀏覽器）
- `npm run build`：建置生產環境（輸出至 `www/`）
- `npm install` 後會自動執行 postinstall，將 icon fonts 複製到 `src/fonts/`

## 技術架構

Framework7 (v9) + Vue 3 + Vite 8 的行動版 Web App。

### 核心結構

- **進入點**：`src/js/app.js` 建立 Vue 實例，掛載 Framework7-Vue 外掛
- **路由**：`src/js/routes.js`，使用 Framework7 內建 router（非 vue-router）
- **狀態管理**：`src/js/store.js`，使用 Framework7 `createStore`（非 Pinia/Vuex），管理 authToken 與驗證狀態
- **根元件**：`src/components/app.vue`，設定 `<f7-app>` 與 `<f7-view>`
- **頁面**：`src/pages/` 目錄

### 分層

| 層級        | 目錄               | 說明                                                      |
| ----------- | ------------------ | --------------------------------------------------------- |
| Composables | `src/composables/` | Vue 3 Composition API（useDialog、useCity、useNavigator） |
| Services    | `src/services/`    | HTTP 呼叫層，使用 `ky` 作為 HTTP client                   |
| Utils       | `src/utils/`       | 純函式工具（日期、數字格式、驗證器等）                    |
| Styles      | `src/css/`         | SCSS，含 variable / mixin / grid 工具                     |

### API 與認證

- 主要 HTTP client：`src/services/api.js`（基於 ky），自動注入 Bearer token
- 認證服務：`src/services/auth.js`（login / refresh / logout，使用 cookie credentials）
- 開發環境透過 Vite proxy 將 `/api` 轉發至後端
- 環境變數 `VITE_API_BASE_URL` 控制 API base URL

### Auto Import

透過 `unplugin-auto-import` 與 `unplugin-vue-components`，Vue 和 Framework7-Vue 的 API / 元件無需手動 import。

## 程式規範

### JSDoc 註解（詳見 AGENTS.md）

- 所有對外函式使用 `/** ... */` 區塊註解，含功能說明（繁體中文）、`@param`、`@returns`
- `options` 參數必須展開各欄位標註
- 修改程式時需同步更新 JSDoc

### 匯入路徑（詳見 AGENTS.md）

- `src` 內跨資料夾：使用 `@/...`
- 同資料夾：使用 `./...`
- 禁止在 `src` 內使用 `../` 指向其他模組

## 格式化

- Prettier：單引號、無分號、300 字元寬度（見 `.prettierrc`）
