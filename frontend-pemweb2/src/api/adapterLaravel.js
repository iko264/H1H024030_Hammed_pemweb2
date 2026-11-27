import klien from './klien'

export default {
  async login(email, kataSandi) {
    const respons = await klien.post('/auth/login', {
      email: email,
      password: kataSandi,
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
        page: halaman,
        cari: cari,
        per_halaman: perHalaman,
      },
    })
    const meta = respons.data.meta
    return {
      data: respons.data.data,
      meta: {
        halaman: meta.current_page,
        perHalaman: meta.per_page,
        total: meta.total,
        totalHalaman: meta.last_page,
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
    const sumber = isi.errors !== undefined ? isi.errors : isi.galat

    if (sumber === undefined || sumber === null || Array.isArray(sumber)) {
      return null
    }

    const peta = {}
    for (const kunci of Object.keys(sumber)) {
      const isiField = sumber[kunci]
      peta[kunci] = Array.isArray(isiField) ? isiField[0] : isiField
    }
    return peta
  },
}
