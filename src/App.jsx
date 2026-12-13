import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Home from './pages/Home'
import Presentations from './pages/Presentations'
import Reports from './pages/Reports'
import Application from './pages/Application'
import About from './pages/About'

function App() {
  return (
    <div className="page-layout">
      <Navigation />
      <main className="page-main" id="main-content">
        <Routes>
          <Route path="/"             element={<Home />}          />
          <Route path="/presentations" element={<Presentations />} />
          <Route path="/reports"       element={<Reports />}       />
          <Route path="/application"   element={<Application />}   />
          <Route path="/about"         element={<About />}         />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
