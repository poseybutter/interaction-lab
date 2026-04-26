import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Header } from './components/ui/Header.jsx'
import SimulatorPage from './pages/SimulatorPage.jsx'
import GuidePage     from './pages/GuidePage.jsx'
import CodePage      from './pages/CodePage.jsx'

export default function App() {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    document.body.classList.toggle('light', !darkMode)
  }, [darkMode])

  return (
    <BrowserRouter>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <Header darkMode={darkMode} onToggleDark={() => setDarkMode(d => !d)} />
        <main style={{ flex: 1, overflow: 'hidden' }}>
          <Routes>
            <Route path="/"          element={<Navigate to="/simulator" replace />} />
            <Route path="/simulator" element={<SimulatorPage darkMode={darkMode} />} />
            <Route path="/guide"     element={<GuidePage darkMode={darkMode} />} />
            <Route path="/code"      element={<CodePage darkMode={darkMode} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}