import ky from 'ky'

// 由上層注入 token 取得方式與 401 統一處理函式
let tokenGetter = null
let unauthorizedHandler = null

const setTokenGetter = (getterFn) => {
  if (typeof getterFn !== 'function') {
    throw new TypeError('setTokenGetter expects a function')
  }
  tokenGetter = getterFn
}

const setUnauthorizedHandler = (handlerFn) => {
  if (typeof handlerFn !== 'function') {
    throw new TypeError('setUnauthorizedHandler expects a function')
  }
  unauthorizedHandler = handlerFn
}

const isFormData = (value) => typeof FormData !== 'undefined' && value instanceof FormData

// 統一處理 JSON 回應；204/空內容回傳 null
const parseJsonResponse = async (response) => {
  if (response.status === 204 || response.status === 205) {
    return null
  }

  const contentLength = response.headers.get('content-length')
  if (contentLength === '0') {
    return null
  }

  const rawText = await response.text()
  if (!rawText) {
    return null
  }

  return JSON.parse(rawText)
}

const api = ky.create({
  prefixUrl: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 10000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  },
  hooks: {
    beforeRequest: [
      (request, options) => {
        // FormData 交給瀏覽器自動帶 boundary，避免錯誤 Content-Type
        if (isFormData(options.body)) {
          request.headers.delete('Content-Type')
        }

        // 若有 token 且呼叫端未自行帶 Authorization，才自動注入
        const token = typeof tokenGetter === 'function' ? tokenGetter() : ''
        if (token && !request.headers.has('Authorization')) {
          request.headers.set('Authorization', `Bearer ${token}`)
        }
      }
    ],
    afterResponse: [
      async (request, options, response) => {
        if (response.status === 401 && typeof unauthorizedHandler === 'function') {
          await unauthorizedHandler({ request, response, options })
        }
      }
    ]
  }
})

const request = (url, options = {}) => api(url, options)

// 常用 CRUD 包裝：預設回傳 parsed JSON
const get = async (url, options = {}) => {
  const response = await api.get(url, options)
  return parseJsonResponse(response)
}

const post = async (url, data, options = {}) => {
  const requestOptions = { ...options }

  if (typeof data !== 'undefined') {
    if (isFormData(data)) {
      requestOptions.body = data
    } else {
      requestOptions.json = data
    }
  }

  const response = await api.post(url, requestOptions)
  return parseJsonResponse(response)
}

const put = async (url, data, options = {}) => {
  const requestOptions = { ...options }

  if (typeof data !== 'undefined') {
    if (isFormData(data)) {
      requestOptions.body = data
    } else {
      requestOptions.json = data
    }
  }

  const response = await api.put(url, requestOptions)
  return parseJsonResponse(response)
}

const del = async (url, options = {}) => {
  const response = await api.delete(url, options)
  return parseJsonResponse(response)
}

export { api, request, setTokenGetter, setUnauthorizedHandler, get, post, put, del }
export default api
