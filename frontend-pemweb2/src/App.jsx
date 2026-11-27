import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import DaftarMahasiswa from './halaman/DaftarMahasiswa'
import FormMahasiswa from './halaman/FormMahasiswa'
import Login from './halaman/Login'
import RuteTerlindungi from './komponen/RuteTerlindungi'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/mahasiswa" replace />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/mahasiswa"
          element={
            <RuteTerlindungi>
              <DaftarMahasiswa />
            </RuteTerlindungi>
          }
        />
        <Route
          path="/mahasiswa/baru"
          element={
            <RuteTerlindungi>
              <FormMahasiswa />
            </RuteTerlindungi>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
