import klien from './klien'

export default {
  async login(email, kataSandi) {
    const respons = await klien.post('/auth/login', {
      email: email,
      kata_sandi: kataSandi,
    })
    return respons.data
  },

  async ambilProfil() {
    const respons = await klien.get('/auth/profil')
    return respons.data
  },

  async logout() {
    const respons = await klien.post('/auth/logout')
    return respons.data
  },

  async ambilDaftarMahasiswa({ halaman = 1, cari = '', perHalaman = 10 }) {
    const respons = await klien.get('/mahasiswa', {
      params: {
        halaman: halaman,
        cari: cari,
        per_halaman: perHalaman,
      },
    })
    return {
      data: respons.data.data,
      meta: {
        halaman: respons.data.meta.halaman,
        perHalaman: respons.data.meta.per_halaman,
        total: respons.data.meta.total,
        totalHalaman: respons.data.meta.total_halaman,
      },
    }
  },

  async ambilDetailMahasiswa(id) {
    const respons = await klien.get(`/mahasiswa/${id}`)
    return respons.data
  },

  async simpanMahasiswa(data) {
    const respons = await klien.post('/mahasiswa', data)
    return respons.data
  },

  async hapusMahasiswa(id) {
    const respons = await klien.delete(`/mahasiswa/${id}`)
    return respons.data
  },

  async ambilDaftarProgramStudi() {
    const respons = await klien.get('/program-studi')
    return respons.data
  },

  susunGalatValidasi(galatAxios) {
    const isi = galatAxios.response.data
    if (isi.galat === undefined || Array.isArray(isi.galat) === false) {
      return null
    }

    const peta = {}
    for (const item of isi.galat) {
      peta[keSnakeCase(item.field)] = item.pesan
    }
    return peta
  },
}

function keSnakeCase(teks) {
  return teks
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1_$2')
    .toLowerCase()
}
