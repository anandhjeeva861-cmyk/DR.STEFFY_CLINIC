import { Link } from 'react-router-dom'
import { Leaf } from 'lucide-react'
import { clinic, treatments } from '../data'
export default function Footer() {
  return <footer><div className="grid">
    <div className="footer-brand"><h3><Leaf aria-hidden="true" /> {clinic.name}</h3><p>Thoughtful Siddha consultations and fertility guidance.</p></div>
    <div><h4>Quick links</h4>{['about', 'treatments', 'fertility', 'doctor', 'contact', 'book'].map(p => <Link key={p} to={`/${p}`}>{p[0].toUpperCase() + p.slice(1)}</Link>)}</div>
    <div><h4>Services</h4>{treatments.map(([t]) => <Link key={t} to="/treatments">{t}</Link>)}</div>
    <div><h4>Contact</h4><p>{clinic.address}</p><p>{clinic.phone}</p><p>{clinic.email}</p></div>
  </div><p className="copy">© {new Date().getFullYear()} {clinic.name}</p></footer>
}
