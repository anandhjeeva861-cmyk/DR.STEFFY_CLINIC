import { Link } from 'react-router-dom'
import { clinic } from '../data'
const parts = [['About the clinic', "Dr. Steffy's clinic offers Siddha consultations and fertility guidance. Contact the clinic to confirm services, timings and appointment availability."], ['The doctor', `${clinic.doctor} is named in the supplied clinic materials. Contact the clinic to confirm qualifications, registration and experience.`], ['Our approach', 'We encourage careful conversations about your health history, current care, daily routine and goals.'], ['Siddha consultation', 'Siddha is a traditional system of medicine. Discuss your individual concerns and any existing treatment with a qualified healthcare professional.']]
export default function About() {
  return <section className="wrap"><p className="eyebrow">About</p><h1>About the clinic</h1>{parts.map(([t, d]) => <div className="line reveal" key={t}><h2>{t}</h2><p>{d}</p></div>)}<Link to="/doctor" className="btn">Meet the doctor</Link></section>
}
