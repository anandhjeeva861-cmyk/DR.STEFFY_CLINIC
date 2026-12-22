import { clinic } from '../data'
export default function DoctorProfile() {
  return <section className="wrap split reveal">
    <div className="doctor-portrait"><img src={`${import.meta.env.BASE_URL}doctor-photo.png`} alt="Portrait of Dr. Steffy Dhayalan" /></div>
    <div><p className="eyebrow">Your consultation</p><h2>{clinic.doctor}</h2>
      <p>Dr. Steffy Dhayalan is featured in the clinic materials as the Siddha doctor. Contact the clinic to confirm qualifications, registration details, experience and appointment availability.</p>
      <h3>Consultation areas</h3><ul><li>Siddha consultation</li><li>Fertility and reproductive wellness</li><li>Health and lifestyle guidance</li></ul>
      <p className="note">Please ask the clinic directly about credentials and whether a consultation is suitable for your needs.</p><a className="btn" href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noreferrer">Contact the clinic</a></div>
  </section>
}

