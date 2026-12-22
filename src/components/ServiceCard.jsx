import { Link } from 'react-router-dom'
import { Sprout } from 'lucide-react'
export default function ServiceCard({ title, text }) {
  return <article className="card reveal"><Sprout /><h3>{title}</h3><p>{text}</p><Link to="/book">Book this consultation</Link></article>
}
