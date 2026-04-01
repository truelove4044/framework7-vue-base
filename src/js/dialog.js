import { f7, f7ready } from 'framework7-vue'

const ensureF7Ready = () =>
  new Promise((resolve) => {
    f7ready(() => {
      resolve(f7 || null)
    })
  })

const normalizeText = (value, fallback) =>
  typeof value === 'string' && value.trim() ? value : fallback

const toMessageText = (message) => (typeof message === 'string' ? message : String(message ?? ''))

export const showAlert = async (message, options = {}) => {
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

export const showConfirm = async (message, options = {}) => {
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
