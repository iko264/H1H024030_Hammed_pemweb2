import axios from 'axios'
import { baseURL, kunciApi } from './konfigurasi'

const klien = axios.create({
  baseURL: baseURL(),
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

if (kunciApi()) {
  klien.defaults.headers.common['X-Api-Key'] = kunciApi()
}

klien.interceptors.request.use((konfigurasi) => {
  const token = sessionStorage.getItem('token')
  if (token) {
    konfigurasi.headers.Authorization = `Bearer ${token}`
  }
  return konfigurasi
})

klien.interceptors.response.use(
  (respons) => respons,
  (galat) => {
    if (galat.response && galat.response.status === 401) {
      sessionStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(galat)
  },
)

export default klien
