import { backendAktif, BACKEND_LARAVEL } from './konfigurasi'
import adapterFiber from './adapterFiber'
import adapterLaravel from './adapterLaravel'

const petaAdapter = {
  fiber: adapterFiber,
  laravel: adapterLaravel,
}

const adapter = petaAdapter[backendAktif()]

export function sedangLaravel() {
  return backendAktif() === BACKEND_LARAVEL
}

export function login(email, kataSandi) {
  return adapter.login(email, kataSandi)
}

export function ambilProfil() {
  return adapter.ambilProfil()
}

export function logout() {
  return adapter.logout()
}

export function ambilDaftarMahasiswa(parameter) {
  return adapter.ambilDaftarMahasiswa(parameter)
}

export function ambilDetailMahasiswa(id) {
  return adapter.ambilDetailMahasiswa(id)
}

export function simpanMahasiswa(data) {
  return adapter.simpanMahasiswa(data)
}

export function hapusMahasiswa(id) {
  return adapter.hapusMahasiswa(id)
}

export function ambilDaftarProgramStudi() {
  return adapter.ambilDaftarProgramStudi()
}

export function susunGalatValidasi(galatAxios) {
  return adapter.susunGalatValidasi(galatAxios)
}
