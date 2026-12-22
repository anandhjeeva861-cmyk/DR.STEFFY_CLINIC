import { Link } from 'react-router-dom'
import { ArrowUpRight, Sprout } from 'lucide-react'
export default function ServiceCard({ title, text, index }) {
  return <article className="card service-card reveal">
    <div className="service-card-top"><span className="service-icon"><Sprout size={20} strokeWidth={1.7} /></span><span className="service-index">{String(index).padStart(2, '0')}</span></div>
    <h3>{title}</h3><p>{text}</p>
    <Link to="/book">Ask about this <ArrowUpRight size={16} /></Link>
  </article>
}
