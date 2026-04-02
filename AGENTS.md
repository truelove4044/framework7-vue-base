# JavaScript 註解（JSDoc）規範

所有 JavaScript（含 composables）函式註解請使用 JSDoc，統一格式如下：

1. 使用區塊註解 `/** ... */`，不得使用零散行內註解取代函式說明。
2. 每個對外函式需包含：
   - 一行功能說明（繁體中文）。
   - `@param`（每個參數都要標註型別與用途）。
   - `@returns`（明確標註回傳型別與語意）。
3. 若有 `options` 參數，必須展開欄位註解，不可只寫泛用型別：
   - `@param {object} [options={}]`
   - `@param {string} [options.title='提示'] - 對話框標題`
   - `@param {string} [options.okText='確定'] - 確認按鈕文字`
4. composable 回傳物件請使用展開式標註：
   - `@returns {object}`
   - `@property {...} ...`
5. 註解內容需與實際程式行為一致；修改參數、預設值或回傳結構時，必須同步更新 JSDoc。

## 範例

```js
/**
 * 顯示確認對話框
 * @param {unknown} message - 要顯示的訊息內容
 * @param {object} [options={}] - 對話框選項
 * @param {string} [options.title='提示'] - 對話框標題
 * @param {string} [options.okText='確定'] - 確認按鈕文字
 * @param {string} [options.cancelText='取消'] - 取消按鈕文字
 * @returns {Promise<boolean>} - 使用者確認為 true，取消或關閉為 false
 */
```

# 匯入路徑規範（resolve alias @）

`vite.config.js` 已設定 `resolve.alias`：`@ -> src`。請依下列規範撰寫 import：

1. 在 `src` 內跨資料夾匯入時，一律使用 `@/...`。
2. 同資料夾匯入允許使用 `./...`。
3. 禁止在 `src` 程式碼中使用 `../` 指向 `src` 內其他模組（避免深層相對路徑）。
4. 非 `src` 執行環境（如 `vite.config.js`、工具腳本）不強制使用 `@`，以該環境可解析寫法為準。

## 正確 / 錯誤範例

```js
// 正確：src 內跨資料夾一律使用 @
import { useDialog } from '@/composables/useDialog'

// 錯誤：src 內跨資料夾不可使用 ../
import { useDialog } from '../../composables/useDialog'
```

```js
// 正確：同資料夾可用 ./
import CitySelect from './CitySelect.vue'

// 錯誤：把同資料夾硬寫成深層相對路徑
import CitySelect from '../components/CitySelect.vue'
```
