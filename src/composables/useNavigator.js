import { f7, f7ready } from 'framework7-vue'

/**
 * 提供 Framework7 導航相關方法。
 *
 * @example
 * const { goPage, goBack, reloadPage } = useNavigator()
 * goPage('/home') // 一般導頁
 * goPage('/login', { reloadCurrent: true, animate: false }) // 支援 router 選項
 * goBack() // 返回上一頁
 * reloadPage() // 重新載入目前頁面
 * @returns {{
 * goPage: (path: string, options?: Record<string, unknown>) => void,
 * goBack: (options?: Record<string, unknown>) => void,
 * reloadPage: () => void
 * }}
 */

/**
 * 取得主視圖的 router 實例。
 * @returns {object | null}
 */
const getMainRouter = () => f7?.views?.main?.router || null

export function useNavigator() {
  /**
   * 前往指定頁面
   * @param {string} path - 要導向的路徑
   * @param {object} [options={}] - Framework7 router.navigate 的選項
   * @param {boolean} [options.reloadCurrent] - 重新載入目前頁面
   * @param {boolean} [options.reloadAll] - 清除 router stack 並載入新頁面
   * @param {boolean} [options.animate] - 是否啟用轉場動畫
   * @param {boolean} [options.ignoreCache] - 忽略快取
   * @param {boolean} [options.replaceState] - 不建立新 history 記錄
   * @returns {void}
   */
  const goPage = (path, options = {}) => {
    f7ready(() => {
      const router = getMainRouter()
      if (!router) return
      try {
        router.navigate(path, options)
      } catch (err) {
        console.error('[useNavigator] 導頁失敗：', err)
      }
    })
  }

  /**
   * 返回上一頁
   * @param {object} [options={}] - Framework7 router.back 的選項
   * @returns {void}
   */
  const goBack = (options = {}) => {
    f7ready(() => {
      const router = getMainRouter()
      if (!router) return
      try {
        router.back(options)
      } catch (err) {
        console.error('[useNavigator] 返回上一頁失敗：', err)
      }
    })
  }

  /**
   * 重新載入目前頁面
   * @returns {void}
   */
  const reloadPage = () => {
    f7ready(() => {
      const router = getMainRouter()
      if (!router) return
      try {
        router.refreshPage()
      } catch (err) {
        console.error('[useNavigator] 重新載入頁面失敗：', err)
      }
    })
  }

  return { goPage, goBack, reloadPage }
}
