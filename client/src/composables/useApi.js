import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000
})

api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const message = err.response?.data?.error || '请求失败，请稍后再试'
    return Promise.reject(new Error(message))
  }
)

export default api
