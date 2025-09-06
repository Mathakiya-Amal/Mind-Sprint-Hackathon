
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './styles/index.css'
import 'leaflet/dist/leaflet.css'
import Layout from './layout/Layout'
import MapPage from './pages/Map'
import AddFountainPage from './pages/AddFountain'
import { SessionProvider } from './supabase/SessionContext'

function App() {
  return (
    <SessionProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/map" replace />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/addfountain" element={<AddFountainPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </SessionProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
