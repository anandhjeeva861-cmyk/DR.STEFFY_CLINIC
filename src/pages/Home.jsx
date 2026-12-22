import { Link } from 'react-router-dom'
import { ArrowRight, HeartHandshake, Leaf, MessageCircle, Stethoscope } from 'lucide-react'
import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import { treatments, clinic, disclaimer } from '../data'

const approach = [
  { icon: HeartHandshake, title: 'A conversation first', text: 'Share your concerns, history and goals in a calm, private consultation.' },
  { icon: Leaf, title: 'A whole person view', text: 'Discuss how everyday routines and wellbeing fit into your care.' },
  { icon: Stethoscope, title: 'Clear next steps', text: 'Understand your options and when other medical care may be needed.' },
]

export default function Home() {
  return <>
    <Hero />

    <section className="home-intro wrap reveal">
      <div className="section-heading">
        <p className="eyebrow">Care that starts with listening</p>
        <h2>Support for your wellbeing, at your pace.</h2>
        <p>Explore the consultation areas offered at the clinic. Your needs are personal, so care and next steps are discussed directly with the doctor.</p>
      </div>
      <div className="home-services grid">
        {treatments.slice(0, 6).map(([title, text], index) => <ServiceCard key={title} title={title} text={text} index={index + 1} />)}
      </div>
      <Link to="/treatments" className="btn ghost home-more">Explore all services <ArrowRight size={17} /></Link>
    </section>

    <section className="approach-section">
      <div className="wrap reveal">
        <div className="section-heading">
          <p className="eyebrow">A considered approach</p>
          <h2>Personal, clear and respectful care.</h2>
        </div>
        <div className="approach-grid">
          {approach.map(({ icon: Icon, title, text }, index) => <article className="approach-card" key={title}>
            <span className="approach-number">0{index + 1}</span>
            <span className="approach-icon"><Icon size={22} strokeWidth={1.7} /></span>
            <h3>{title}</h3><p>{text}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="visit-section wrap reveal">
      <div className="visit-card">
        <div className="visit-copy">
          <p className="eyebrow">Your next step</p>
          <h2>Let’s talk about your care.</h2>
          <p>Contact the clinic to ask a question or request a consultation with {clinic.doctor}.</p>
          <div className="row">
            <Link className="btn" to="/book">Request a consultation <ArrowRight size={17} /></Link>
            <a className="btn light-ghost" href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp</a>
          </div>
        </div>
        <div className="visit-details">
          <span className="visit-label">Clinic details</span>
          <p><strong>Address</strong>{clinic.address}</p>
          <p><strong>Call</strong><a href={`tel:${clinic.phone}`}>{clinic.phone}</a></p>
          <p><strong>Hours</strong>{clinic.hours}</p>
          <Link to="/contact" className="visit-link">More contact information <ArrowRight size={16} /></Link>
        </div>
      </div>
      <p className="note home-disclaimer">{disclaimer}</p>
    </section>
  </>
}
