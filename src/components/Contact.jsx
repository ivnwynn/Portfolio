import { useState } from 'react'
import { Mail, Github, Linkedin, Facebook, Instagram } from 'lucide-react'
import Section from './Section.jsx'
import { profile } from '../data/site.js'

export default function Contact() {
  const [form, setForm] = useState({ name: '', message: '' })
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // No backend: opens the visitor's email app with the message filled in.
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Project inquiry from ${form.name}`)
    const body = encodeURIComponent(form.message)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <Section id="contact" title="Let's talk about your project" intro="Have a website or small tool in mind? Send me a message and we can discuss what you need.">
      <div className="contact">
        <ul className="contact-links">
          <li><a href={`mailto:${profile.email}`}><Mail size={18} aria-hidden="true" /> {profile.email}</a></li>
          {profile.github && <li><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} aria-hidden="true" /> GitHub</a></li>}
          {profile.linkedin && <li><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} aria-hidden="true" /> LinkedIn</a></li>}
           {profile.instagram && <li><a href={profile.instagram} target="_blank" rel="noreferrer"><Instagram size={18} aria-hidden="true" /> Instagram</a></li>}
          {profile.facebook && <li><a href={profile.facebook} target="_blank" rel="noreferrer"><Facebook size={18} aria-hidden="true" /> Facebook</a></li>}
        </ul>
        <form className="card form" onSubmit={submit}>
          <label>Your name
            <input name="name" value={form.name} onChange={update} required autoComplete="name" />
          </label>
          <label>Message
            <textarea name="message" rows="5" value={form.message} onChange={update} required />
          </label>
          <button className="btn primary" type="submit">Send by email</button>
          <p className="hint">This opens your email app with the message ready to send.</p>
        </form>
      </div>
    </Section>
  )
}
