import { useEffect } from 'react'

export default function DialogKonfirmasi({
  terbuka,
  judul = 'Konfirmasi',
  pesan,
  teksYa = 'Ya, lanjutkan',
  teksTidak = 'Batal',
  sedangProses = false,
  padaYa,
  padaTidak,
}) {
  useEffect(() => {
    if (terbuka === false) {
      return
    }

    function tanganiTombol(peristiwa) {
      if (peristiwa.key === 'Escape') {
        padaTidak()
      }
    }

    document.addEventListener('keydown', tanganiTombol)
    return () => {
      document.removeEventListener('keydown', tanganiTombol)
    }
  }, [terbuka, padaTidak])

  if (terbuka === false) {
    return null
  }

  return (
    <div className="dialog-lapis" onClick={padaTidak}>
      <div
        className="dialog-kotak"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-judul"
        onClick={(peristiwa) => peristiwa.stopPropagation()}
      >
        <h2 id="dialog-judul">{judul}</h2>
        <p>{pesan}</p>
        <div className="dialog-aksi">
          <button type="button" className="tombol-batal" onClick={padaTidak} disabled={sedangProses}>
            {teksTidak}
          </button>
          <button type="button" className="tombol-bahaya" onClick={padaYa} disabled={sedangProses}>
            {sedangProses ? 'Memproses' : teksYa}
          </button>
        </div>
      </div>
    </div>
  )
}
