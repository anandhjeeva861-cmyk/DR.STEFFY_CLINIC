import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import { treatments, clinic, disclaimer } from '../data'
export default function Home() {
  return <><Hero />
    <section className="wrap reveal"><div className="section-heading"><p className="eyebrow">Care that starts with listening</p><h2>Health services</h2><p>Explore the consultation areas listed by the clinic. Your care plan should be discussed directly with the doctor.</p></div><div className="grid">{treatments.slice(0, 6).map(([t, d]) => <ServiceCard key={t} title={t} text={d} />)}</div><Link to="/treatments" className="btn ghost">View all services</Link></section>
    <section className="band"><div className="wrap reveal"><div className="section-heading"><p className="eyebrow">A considered approach</p><h2>Personal, clear and respectful care</h2></div><div className="grid">{[['Personal attention', 'Time to discuss your history, concerns and goals.'], ['Whole person view', 'Food, sleep and daily routines can be part of the conversation.'], ['Clear next steps', 'Discuss options, limits and when other medical care may be needed.']].map(([t, d]) => <div key={t} className="card"><h3>{t}</h3><p>{d}</p></div>)}</div></div></section>
    <section className="wrap reveal"><h2>Visit the clinic</h2><p>{clinic.address}<br />{clinic.phone}<br />{clinic.hours}</p><div className="row"><Link className="btn" to="/contact">Contact the clinic</Link><Link className="btn ghost" to="/book">Request a consultation</Link></div><p className="note">{disclaimer}</p></section>
  </>
}
