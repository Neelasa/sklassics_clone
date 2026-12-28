import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Home } from './pages/Home'
import { AiProjects } from './pages/AiProjects'
import { Works } from './pages/Works'
import { WebDesigns } from './pages/WebDesigns'
import { Wedding } from './pages/Wedding'
import { Profiles } from './pages/Profiles'
import { About } from './pages/About'
import { Contact } from './pages/Contact'

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ai-projects" element={<AiProjects />} />
        <Route path="/works" element={<Works />} />
        <Route path="/web-designs" element={<WebDesigns />} />
        <Route path="/wedding" element={<Wedding />} />
        <Route path="/profiles" element={<Profiles />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}