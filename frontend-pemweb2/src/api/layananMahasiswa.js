import {
  ambilDaftarMahasiswa as delegasiDaftar,
  ambilDetailMahasiswa as delegasiDetail,
  simpanMahasiswa as delegasiSimpan,
  hapusMahasiswa as delegasiHapus,
} from './indeks'

export function ambilDaftarMahasiswa(parameter) {
  return delegasiDaftar(parameter)
}

export function ambilDetailMahasiswa(id) {
  return delegasiDetail(id)
}

export function simpanMahasiswa(data) {
  return delegasiSimpan(data)
}

export function hapusMahasiswa(id) {
  return delegasiHapus(id)
}
