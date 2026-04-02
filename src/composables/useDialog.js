import { f7, f7ready } from 'framework7-vue'

/**
 * 等待 Framework7 初始化完成並回傳 app 實例
 * @returns {Promise<object|null>}
 */
const ensureF7Ready = () =>
  new Promise((resolve) => {
    f7ready(() => {
      resolve(f7 || null)
    })
  })

/**
 * 將自訂文字標準化，空字串時回退到預設值
 * @param {unknown} value - 待檢查的輸入值
 * @param {string} fallback - 預設文字
 * @returns {string}
 */
const normalizeText = (value, fallback) =>
  typeof value === 'string' && value.trim() ? value : fallback

/**
 * 將訊息轉為可顯示文字
 * @param {unknown} message - 提示訊息
 * @returns {string}
 */
const toMessageText = (message) => (typeof message === 'string' ? message : String(message ?? ''))

/**
 * useDialog
 * Framework7 對話框功能組合
 * 提供 showAlert / showConfirm 兩種常用方法
 *
 * @example
 * const { showAlert, showConfirm } = useDialog()
 * await showAlert('儲存成功')
 * const confirmed = await showConfirm('確定要刪除嗎？')
 */
export function useDialog() {
  /**
   * 顯示提示對話框
   * @param {unknown} message - 要顯示的訊息內容
   * @param {object} [options={}] - 對話框選項
   * @param {string} [options.title='提示'] - 對話框標題
   * @param {string} [options.okText='確定'] - 確認按鈕文字
   * @returns {Promise<void>}
   */
  const showAlert = async (message, options = {}) => {
    const app = await ensureF7Ready()
    if (!app || !app.dialog) {
      return
    }

    const title = normalizeText(options.title, '提示')
    const okText = normalizeText(options.okText, '確定')
    const text = toMessageText(message)

    await new Promise((resolve) => {
      const dialog = app.dialog.create({
        title,
        text,
        closeByBackdropClick: true,
        buttons: [
          {
            text: okText,
            bold: true,
            onClick: () => resolve()
          }
        ],
        on: {
          closed: () => resolve()
        }
      })

      dialog.open()
    })
  }

  /**
   * 顯示確認對話框
   * @param {unknown} message - 要顯示的訊息內容
   * @param {object} [options={}] - 對話框選項
   * @param {string} [options.title='提示'] - 對話框標題
   * @param {string} [options.okText='確定'] - 確認按鈕文字
   * @param {string} [options.cancelText='取消'] - 取消按鈕文字
   * @returns {Promise<boolean>} - 使用者確認為 true，取消或關閉為 false
   */
  const showConfirm = async (message, options = {}) => {
    const app = await ensureF7Ready()
    if (!app || !app.dialog) {
      return false
    }

    const title = normalizeText(options.title, '提示')
    const okText = normalizeText(options.okText, '確定')
    const cancelText = normalizeText(options.cancelText, '取消')
    const text = toMessageText(message)

    return new Promise((resolve) => {
      let settled = false
      const settle = (value) => {
        if (settled) {
          return
        }
        settled = true
        resolve(value)
      }

      const dialog = app.dialog.create({
        title,
        text,
        closeByBackdropClick: true,
        buttons: [
          {
            text: cancelText,
            onClick: () => settle(false)
          },
          {
            text: okText,
            bold: true,
            onClick: () => settle(true)
          }
        ],
        on: {
          closed: () => settle(false)
        }
      })

      dialog.open()
    })
  }

  return {
    showAlert,
    showConfirm
  }
}
