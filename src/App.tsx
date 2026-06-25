import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

import Navigation from './components/Navigation'
import { Footer } from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import Industries from './pages/Industries'
import About from './pages/About'
import { ProjectInquiryProvider } from './context/ProjectInquiryContext'
import ProjectInquiryModal from './components/ProjectInquiry/ProjectInquiryModal'

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light')

  return (
    <ProjectInquiryProvider>
      <Router>
        <div className="page-container">
          <div className="mesh-bg" />
          <Navigation theme={theme} toggleTheme={toggleTheme} />

          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/industries" element={<Industries />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<div style={{minHeight: '60vh', paddingTop: '20vh', textAlign: 'center'}}>Coming soon...</div>} />
            </Routes>
          </AnimatePresence>

          <Footer />
          <ProjectInquiryModal />
        </div>
      </Router>
    </ProjectInquiryProvider>
  )
}

export default App
