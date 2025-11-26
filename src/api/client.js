import axios from 'axios'

const api = axios.create({
  baseURL: 'https://dummyjson.com',
})

api.interceptors.request.use((config) => {
  try {
    const stored = JSON.parse(localStorage.getItem('auth') || '{}')
    const token = stored?.token
    if (token) {
      config.headers = config.headers || {}
      config.headers.Authorization = `Bearer ${token}`
    }
  } catch (_) {}
  return config
})

export default api