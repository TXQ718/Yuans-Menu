import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000
})

// Attach token to management requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('admin_token')
    }
    const message = err.response?.data?.error || '请求失败，请稍后再试'
    return Promise.reject(new Error(message))
  }
)

export default api
