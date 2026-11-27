import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { simpanMahasiswa } from '../api/layananMahasiswa'
import { ambilDaftarProgramStudi } from '../api/layananProgramStudi'
import { susunGalatValidasi } from '../api/indeks'

const awal = {
  program_studi_id: '',
  nim: '',
  nama: '',
  email: '',
  angkatan: '',
  ipk: '',
  aktif: true,
}

export default function FormMahasiswa() {
  const [bentuk, setBentuk] = useState(awal)
  const [daftarProdi, setDaftarProdi] = useState([])
  const [galatPerField, setGalatPerField] = useState({})
  const [pesanGalat, setPesanGalat] = useState('')
  const [sedangMemuat, setSedangMemuat] = useState(false)
  const [sedangKirim, setSedangKirim] = useState(false)
  const navigasi = useNavigate()

  useEffect(() => {
    let dibatalkan = false

    async function muatProdi() {
      setSedangMemuat(true)
      try {
        const hasil = await ambilDaftarProgramStudi()
        if (dibatalkan === false) {
          setDaftarProdi(hasil.data)
        }
      } catch {
        if (dibatalkan === false) {
          setPesanGalat('Gagal memuat daftar program studi')
        }
      } finally {
        if (dibatalkan === false) {
          setSedangMemuat(false)
        }
      }
    }

    muatProdi()

    return () => {
      dibatalkan = true
    }
  }, [])

  function tanganiUbah(peristiwa) {
    const { name, value, type, checked } = peristiwa.target
    setBentuk((sebelumnya) => ({
      ...sebelumnya,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  async function tanganiKirim(peristiwa) {
    peristiwa.preventDefault()
    setPesanGalat('')
    setGalatPerField({})
    setSedangKirim(true)

    try {
      await simpanMahasiswa({
        program_studi_id: Number(bentuk.program_studi_id),
        nim: bentuk.nim,
        nama: bentuk.nama,
        email: bentuk.email,
        angkatan: Number(bentuk.angkatan),
        ipk: Number(bentuk.ipk),
        aktif: bentuk.aktif,
      })
      navigasi('/mahasiswa')
    } catch (galat) {
      if (galat.response) {
        const isi = galat.response.data
        const petaGalat = susunGalatValidasi(galat)

        if (petaGalat !== null) {
          setGalatPerField(petaGalat)
          setPesanGalat(isi.pesan || 'Data yang dikirim tidak valid')
        } else if (isi && isi.pesan) {
          setPesanGalat(isi.pesan)
        } else {
          setPesanGalat('Terjadi kesalahan pada server')
        }
      } else {
        setPesanGalat('Tidak dapat menghubungi server')
      }
    } finally {
      setSedangKirim(false)
    }
  }

  return (
    <div className="panel" style={{ maxWidth: 560, margin: '40px auto' }}>
      <h1>Tambah Mahasiswa</h1>
      {pesanGalat && <p className="pesan-galat">{pesanGalat}</p>}
      {sedangMemuat && <p>Memuat program studi</p>}
      <form onSubmit={tanganiKirim} noValidate>
        <div className={`form-grup ${galatPerField.nim ? 'form-grup-galat' : ''}`}>
          <label htmlFor="nim">NIM</label>
          <input
            id="nim"
            name="nim"
            type="text"
            value={bentuk.nim}
            onChange={tanganiUbah}
          />
          {galatPerField.nim && <p className="galat-field">{galatPerField.nim}</p>}
        </div>

        <div className={`form-grup ${galatPerField.nama ? 'form-grup-galat' : ''}`}>
          <label htmlFor="nama">Nama</label>
          <input
            id="nama"
            name="nama"
            type="text"
            value={bentuk.nama}
            onChange={tanganiUbah}
          />
          {galatPerField.nama && <p className="galat-field">{galatPerField.nama}</p>}
        </div>

        <div className={`form-grup ${galatPerField.email ? 'form-grup-galat' : ''}`}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={bentuk.email}
            onChange={tanganiUbah}
          />
          {galatPerField.email && <p className="galat-field">{galatPerField.email}</p>}
        </div>

        <div className={`form-grup ${galatPerField.program_studi_id ? 'form-grup-galat' : ''}`}>
          <label htmlFor="program-studi">Program Studi</label>
          <select
            id="program-studi"
            name="program_studi_id"
            value={bentuk.program_studi_id}
            onChange={tanganiUbah}
          >
            <option value="">Pilih program studi</option>
            {daftarProdi.map((prodi) => (
              <option key={prodi.id} value={prodi.id}>
                {prodi.kode} - {prodi.nama} ({prodi.jenjang})
              </option>
            ))}
          </select>
          {galatPerField.program_studi_id && (
            <p className="galat-field">{galatPerField.program_studi_id}</p>
          )}
        </div>

        <div className={`form-grup ${galatPerField.angkatan ? 'form-grup-galat' : ''}`}>
          <label htmlFor="angkatan">Angkatan</label>
          <input
            id="angkatan"
            name="angkatan"
            type="number"
            value={bentuk.angkatan}
            onChange={tanganiUbah}
          />
          {galatPerField.angkatan && (
            <p className="galat-field">{galatPerField.angkatan}</p>
          )}
        </div>

        <div className={`form-grup ${galatPerField.ipk ? 'form-grup-galat' : ''}`}>
          <label htmlFor="ipk">IPK</label>
          <input
            id="ipk"
            name="ipk"
            type="number"
            step="0.01"
            min="0"
            max="4"
            value={bentuk.ipk}
            onChange={tanganiUbah}
          />
          {galatPerField.ipk && <p className="galat-field">{galatPerField.ipk}</p>}
        </div>

        <div className="form-grup form-grup-sandi">
          <label>
            <input
              name="aktif"
              type="checkbox"
              checked={bentuk.aktif}
              onChange={tanganiUbah}
            />
            <span>Aktif</span>
          </label>
        </div>

        <div className="aksi-form">
          <button type="submit" disabled={sedangKirim}>
            {sedangKirim ? 'Menyimpan' : 'Simpan'}
          </button>
          <button
            type="button"
            className="tombol-batal"
            onClick={() => navigasi('/mahasiswa')}
          >
            Batal
          </button>
        </div>
      </form>
    </div>
  )
}
