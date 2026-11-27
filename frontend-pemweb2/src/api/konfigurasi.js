export const BACKEND_FIBER = 'fiber'
export const BACKEND_LARAVEL = 'laravel'

const petaBaseURL = {
  [BACKEND_FIBER]: import.meta.env.VITE_API_FIBER,
  [BACKEND_LARAVEL]: import.meta.env.VITE_API_LARAVEL,
}

const petaKunciApi = {
  [BACKEND_FIBER]: import.meta.env.VITE_API_KEY,
  [BACKEND_LARAVEL]: undefined,
}

export function backendAktif() {
  const nilai = (import.meta.env.VITE_BACKEND || BACKEND_FIBER).toLowerCase()
  return petaBaseURL[nilai] !== undefined ? nilai : BACKEND_FIBER
}

export function baseURL() {
  return petaBaseURL[backendAktif()]
}

export function kunciApi() {
  return petaKunciApi[backendAktif()]
}
