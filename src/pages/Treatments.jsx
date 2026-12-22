import ServiceCard from '../components/ServiceCard'
import { treatments, disclaimer } from '../data'
export default function Treatments() {
  return <section className="wrap"><h1>Our treatments</h1><div className="grid">{treatments.map(([t, d]) => <ServiceCard key={t} title={t} text={d} />)}</div><p className="note">{disclaimer}</p></section>
}
