import { useState } from 'react'
import { treatments } from '../data'
const empty = { name: '', phone: '', email: '', date: '', time: '', type: '', message: '' }
const fields = [['name', 'Patient Name'], ['phone', 'Phone Number', 'tel'], ['email', 'Email', 'email'], ['date', 'Preferred Date', 'date'], ['time', 'Preferred Time', 'time']]
export default function AppointmentForm() {
  const [v, setV] = useState(empty)
  const [err, setErr] = useState({})
  const [state, setState] = useState('idle')
  const now = new Date()
  const today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  const change = e => setV({ ...v, [e.target.name]: e.target.value })
  const submit = e => {
    e.preventDefault()
    const x = {}
    if (v.name.trim().length < 2) x.name = 'Enter the patient name'
    if (!/^(\+91)?[6-9]\d{9}$/.test(v.phone.replace(/[\s-]/g, ''))) x.phone = 'Enter a 10-digit mobile number'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) x.email = 'Enter a valid email'
    if (!v.date || v.date < today) x.date = 'Choose today or a later date'
    if (!v.time) x.time = 'Choose a time'
    if (!v.type) x.type = 'Choose a consultation type'
    setErr(x)
    if (Object.keys(x).length) return
    setState('loading')
    setTimeout(() => setState('done'), 900)
  }
  return <section className="wrap narrow"><h1>Book an appointment</h1>
    <p className="note">Demo only: this form does not send or save your details. Call or WhatsApp the clinic to confirm a visit.</p>
    {state === 'done' ? <div role="status" className="card"><h3>Demo request completed</h3><p>Thank you, {v.name}. No booking has been sent yet.</p>
      <button className="btn" onClick={() => { setV(empty); setState('idle') }}>Fill another request</button></div>
    : <form onSubmit={submit} noValidate>
      {fields.map(([n, l, t = 'text']) => <label key={n}>{l}<input name={n} type={t} value={v[n]} onChange={change} min={n === 'date' ? today : undefined} aria-invalid={!!err[n]} />{err[n] && <small>{err[n]}</small>}</label>)}
      <label>Consultation Type<select name="type" value={v.type} onChange={change}><option value="">Select</option>{treatments.map(([t]) => <option key={t}>{t}</option>)}</select>{err.type && <small>{err.type}</small>}</label>
      <label className="full">Message<textarea name="message" rows="4" value={v.message} onChange={change} /></label>
      <button className="btn full" disabled={state === 'loading'}>{state === 'loading' ? 'Booking…' : 'Book Appointment'}</button>
    </form>}
  </section>
}
