import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import { clinic } from '../data'
export default function Hero() {
  return <section className="hero">
    <div><p className="eyebrow">Siddha care · Fertility guidance · Personal attention</p><h1>{clinic.name}</h1><p className="tag">{clinic.tagline}</p>
      <p>Thoughtful consultations for your health concerns, daily routine and personal goals.</p>
      <div className="row"><Link to="/book" className="btn">Book a consultation <ArrowRight size={17} /></Link><a href={`tel:${clinic.phone}`} className="btn ghost"><Phone size={16} /> Call {clinic.phone}</a></div>
      <p className="hero-doctor">Consult with <strong>{clinic.doctor}</strong></p></div>
    <div className="hero-portrait"><img src={`${import.meta.env.BASE_URL}doctor-photo.png`} alt="Portrait of Dr. Steffy Dhayalan" /><div className="portrait-caption"><span>Dr. Steffy Dhayalan</span><small>Siddha consultation</small></div></div>
  </section>
}

