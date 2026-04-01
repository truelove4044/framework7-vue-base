import { createStore } from 'framework7/lite'
import { setTokenGetter, setUnauthorizedHandler } from '../services/api'

const store = createStore({
  state: {
    authToken: '',
    isAuthReady: false
  },
  getters: {
    authToken({ state }) {
      return state.authToken
    }
  },
  actions: {
    setAuthToken({ state }, token) {
      state.authToken = token || ''
    },
    clearAuthToken({ state }) {
      state.authToken = ''
    },
    setAuthReady({ state }, ready) {
      state.isAuthReady = !!ready
    }
  }
})

setTokenGetter(() => store.state.authToken || '')
setUnauthorizedHandler(() => {
  store.dispatch('clearAuthToken')
})

export default store
