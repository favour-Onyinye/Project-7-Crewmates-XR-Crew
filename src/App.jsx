import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import CreateCrewmate from './pages/CreateCrewmate'
import CrewGallery from './pages/CrewGallery'
import CrewmateDetail from './pages/CrewmateDetail'
import EditCrewmate from './pages/EditCrewmate'

import './App.css'

function App() {
  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateCrewmate />} />
          <Route path="/crew" element={<CrewGallery />} />
          <Route path="/crew/:id" element={<CrewmateDetail />} />
          <Route path="/crew/:id/edit" element={<EditCrewmate />} />
          <Route
            path="*"
            element={<h1>404 — Page Not Found</h1>}
          />
        </Routes>
      </main>
    </div>
  )
}

export default App
