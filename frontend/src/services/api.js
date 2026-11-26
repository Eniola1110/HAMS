
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.request.use((config) => {
  const savedAuth =
    localStorage.getItem('hams_auth') ||
    sessionStorage.getItem('hams_auth')

  if (savedAuth) {
    const authData = JSON.parse(savedAuth)

    if (authData.token) {
      config.headers.Authorization = `Bearer ${authData.token}`
    }
  }

  return config
})

export default api
