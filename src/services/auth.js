import { post } from './api'

export const login = (data) => post('auth/login', data, { credentials: 'include' })

export const refreshAuth = () => post('auth/refresh', undefined, { credentials: 'include' })

export const logout = () => post('auth/logout', undefined, { credentials: 'include' })
