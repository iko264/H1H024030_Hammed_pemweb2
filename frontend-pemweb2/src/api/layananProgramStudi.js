import klien from './klien'

export async function ambilDaftarProgramStudi() {
  const respons = await klien.get('/program-studi')
  return respons.data
}
