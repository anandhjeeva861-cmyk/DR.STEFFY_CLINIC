import { MapPin, Phone, Clock } from 'lucide-react'
import { clinic } from '../data'
export default function Contact() {
  return <section className="wrap"><p className="eyebrow">We are here to help</p><h1>Contact the clinic</h1>
    <p>Call or WhatsApp to ask about consultations, timings and directions.</p>
    <div className="contact-details"><p className="row"><MapPin />{clinic.address}</p><p className="row"><Phone /><a href={`tel:${clinic.phone}`}>{clinic.phone}</a></p><p className="row"><Clock />{clinic.hours}</p></div>
    <div className="row"><a className="btn" href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp the clinic</a><a className="btn ghost" href={`tel:${clinic.phone}`}>Call {clinic.phone}</a></div>
    <div className="contact-doctor"><img src={`${import.meta.env.BASE_URL}doctor-photo.png`} alt="Portrait of Dr. Steffy Dhayalan" /><div><p className="eyebrow">Your doctor</p><h2>{clinic.doctor}</h2><p>Contact the clinic to ask about available consultation times and services.</p></div></div>
  </section>
}

