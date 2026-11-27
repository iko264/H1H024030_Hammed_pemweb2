import { login as delegasiLogin, ambilProfil as delegasiProfil, logout as delegasiLogout } from './indeks'

export function login(email, kataSandi) {
  return delegasiLogin(email, kataSandi)
}

export function ambilProfil() {
  return delegasiProfil()
}

export function logout() {
  return delegasiLogout()
}
