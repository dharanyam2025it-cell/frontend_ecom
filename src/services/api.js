import axios from 'axios'

export const TOKEN_KEY = 'forma_session_token'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://backend-ecom-ruzt.onrender.com',
  timeout: 20000,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = window.sessionStorage.getItem(TOKEN_KEY)
  const requestUrl = config.url || ''
  const isAuthSubmission = requestUrl.startsWith('/api/login') || requestUrl.startsWith('/api/register')
  if (token && !isAuthSubmission) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const requestUrl = error.config?.url || ''
    const isAuthSubmission = requestUrl.startsWith('/api/login') || requestUrl.startsWith('/api/register')
    if (error.response?.status === 401 && !isAuthSubmission && window.sessionStorage.getItem(TOKEN_KEY)) {
      window.sessionStorage.removeItem(TOKEN_KEY)
      window.dispatchEvent(new Event('auth:unauthorized'))
    }
    return Promise.reject(error)
  },
)

export default api
