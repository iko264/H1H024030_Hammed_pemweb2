import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ambilDaftarMahasiswa, hapusMahasiswa } from '../api/layananMahasiswa'
import DialogKonfirmasi from '../komponen/DialogKonfirmasi'

export default function DaftarMahasiswa() {
  const [daftar, setDaftar] = useState([])
  const [meta, setMeta] = useState(null)
  const [halaman, setHalaman] = useState(1)
  const [cari, setCari] = useState('')
  const [sedangMemuat, setSedangMemuat] = useState(false)
  const [pesanGalat, setPesanGalat] = useState('')
  const [dipilih, setDipilih] = useState(null)
  const [sedangHapus, setSedangHapus] = useState(false)
  const [pesanSukses, setPesanSukses] = useState('')
  const [versi, setVersi] = useState(0)
  const navigasi = useNavigate()

  useEffect(() => {
    let dibatalkan = false

    async function muatData() {
      setSedangMemuat(true)
      setPesanGalat('')

      try {
        const hasil = await ambilDaftarMahasiswa({
          halaman: halaman,
          cari: cari,
          perHalaman: 10,
        })

        if (dibatalkan === false) {
          setDaftar(hasil.data)
          setMeta(hasil.meta)
        }
      } catch {
        if (dibatalkan === false) {
          setPesanGalat('Gagal memuat data mahasiswa')
        }
      } finally {
        if (dibatalkan === false) {
          setSedangMemuat(false)
        }
      }
    }

    const penunda = setTimeout(muatData, 400)

    return () => {
      dibatalkan = true
      clearTimeout(penunda)
    }
  }, [halaman, cari, versi])

  const tutupDialog = useCallback(() => {
    if (sedangHapus === false) {
      setDipilih(null)
    }
  }, [sedangHapus])

  async function tanganiHapus() {
    setSedangHapus(true)
    setPesanGalat('')

    try {
      await hapusMahasiswa(dipilih.id)
      setDipilih(null)  
      setPesanSukses(`Mahasiswa ${dipilih.nama} berhasil dihapus`)

      if (daftar.length === 1 && halaman > 1) {
        setHalaman(halaman - 1)
      } else {
        setVersi((nilai) => nilai + 1)
      }
    } catch (galat) {
      if (galat.response) {
        const isi = galat.response.data
        if (galat.response.status === 403) {
          setPesanGalat(isi.pesan || 'Anda tidak berwenang menghapus data')
        } else if (isi && isi.pesan) {
          setPesanGalat(isi.pesan)
        } else {
          setPesanGalat('Terjadi kesalahan pada server')
        }
      } else {
        setPesanGalat('Tidak dapat menghubungi server')
      }
      setDipilih(null)
    } finally {
      setSedangHapus(false)
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: '40px auto' }}>
      <h1>Daftar Mahasiswa</h1>
      <div className="toolbar">
        <input
          type="search"
          placeholder="Cari nama atau NIM"
          value={cari}
          onChange={(peristiwa) => {
            setHalaman(1)
            setCari(peristiwa.target.value)
          }}
        />
        <button type="button" onClick={() => navigasi('/mahasiswa/baru')}>
          + Tambah
        </button>
      </div>
      {pesanSukses && <p className="pesan-sukses">{pesanSukses}</p>}
      {sedangMemuat && <p>Memuat data</p>}
      {pesanGalat && <p className="pesan-galat">{pesanGalat}</p>}
      {sedangMemuat === false && daftar.length === 0 && <p>Data tidak ditemukan</p>}
      <table style={{ width: '100%' }}>
        <thead>
          <tr>
            <th>NIM</th>
            <th>Nama</th>
            <th>Angkatan</th>
            <th>IPK</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {daftar.map((mahasiswa) => (
            <tr key={mahasiswa.id}>
              <td>{mahasiswa.nim}</td>
              <td>{mahasiswa.nama}</td>
              <td>{mahasiswa.angkatan}</td>
              <td>{mahasiswa.ipk}</td>
              <td>
                <button
                  type="button"
                  className="tombol-hapus"
                  onClick={() => {
                    setPesanSukses('')
                    setDipilih(mahasiswa)
                  }}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {meta && (
        <div className="paginasi">
          <button onClick={() => setHalaman(halaman - 1)} disabled={halaman <= 1}>
            Sebelumnya
          </button>
          <span>
            Halaman {meta.halaman} dari {meta.totalHalaman}
          </span>
          <button
            onClick={() => setHalaman(halaman + 1)}
            disabled={meta.halaman >= meta.totalHalaman}
          >
            Berikutnya
          </button>
        </div>
      )}
      <DialogKonfirmasi
        terbuka={dipilih !== null}
        judul="Hapus Mahasiswa"
        pesan={
          dipilih
            ? `Yakin ingin menghapus mahasiswa ${dipilih.nama} (${dipilih.nim})? Tindakan ini tidak dapat dibatalkan.`
            : ''
        }
        teksYa="Ya, hapus"
        sedangProses={sedangHapus}
        padaYa={tanganiHapus}
        padaTidak={tutupDialog}
      />
    </div>
  )
}
