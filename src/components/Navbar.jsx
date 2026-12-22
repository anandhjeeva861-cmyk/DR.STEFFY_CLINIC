import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
const links = [['/', 'Home'], ['/about', 'About Us'], ['/treatments', 'Treatments'], ['/fertility', 'Fertility Centre'], ['/doctor', 'Doctor'], ['/contact', 'Contact']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return <header className="nav">
    <Link to="/" className="logo" onClick={close} aria-label="Dr. Steffy's Siddha Clinic home"><img src={`${import.meta.env.BASE_URL}clinic-logo.png`} alt="Dr. Steffy's Siddha Clinic and Natural Fertility Centre" /></Link>
    <button className="burger" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'open' : ''}>
      {links.map(([to, label]) => <NavLink key={to} to={to} onClick={close}>{label}</NavLink>)}
      <Link to="/book" className="btn" onClick={close}>Book Appointment</Link>
    </nav>
  </header>
}
