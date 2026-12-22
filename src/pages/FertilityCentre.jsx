import { Link } from 'react-router-dom'
import { disclaimer } from '../data'
const steps = [['Share your history', 'Bring previous reports and a list of current medicines.'], ['Consultation', 'Discuss cycles, general health, lifestyle and your goals.'], ['Personal plan', 'Receive diet, routine and Siddha care guidance suited to you.'], ['Review', 'Follow up, reassess and get a specialist referral when needed.']]
export default function FertilityCentre() {
  return <section className="wrap"><h1>Natural Fertility Centre</h1><p>Supportive, private consultation for individuals and couples. Both partners are welcome.</p>
    <div className="grid"><div className="card reveal"><h3>Women's reproductive wellness</h3><p>Menstrual health, cycle awareness, nutrition and stress.</p></div>
      <div className="card reveal"><h3>Men's reproductive wellness</h3><p>General health, habits, sleep and reproductive concerns.</p></div></div>
    <h2>How consultation works</h2><ol>{steps.map(([t, d]) => <li key={t} className="reveal"><b>{t}.</b> {d}</li>)}</ol>
    <p className="note">{disclaimer}</p><Link to="/book" className="btn">Book Appointment</Link></section>
}
