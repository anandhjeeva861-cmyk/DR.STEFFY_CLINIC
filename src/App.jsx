import { useEffect } from 'react'
import { Routes, Route, useLocation, Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AppointmentForm from './components/AppointmentForm'
import Home from './pages/Home'
import About from './pages/About'
import Treatments from './pages/Treatments'
import FertilityCentre from './pages/FertilityCentre'
import Doctor from './pages/Doctor'
import Contact from './pages/Contact'
import { clinic } from './data'

const routes = [['/', Home, 'Home'], ['/about', About, 'About Us'], ['/treatments', Treatments, 'Treatments'],
  ['/fertility', FertilityCentre, 'Fertility Centre'], ['/doctor', Doctor, 'Doctor'],
  ['/contact', Contact, 'Contact'], ['/book', AppointmentForm, 'Book Appointment']]

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${routes.find(r => r[0] === pathname)?.[2] ?? 'Page not found'} | ${clinic.short}`
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')))
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
  return <>
    <Navbar />
    <main>
      <Routes>
        {routes.map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
        <Route path="*" element={<section className="wrap"><h1>Page not found</h1><Link to="/">Go to home</Link></section>} />
      </Routes>
    </main>
    <Footer />
    <a className="wa" href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle /></a>
  </>
}
