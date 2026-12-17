import { useState } from 'react'
import { Github, Menu, X } from 'lucide-react'
import { nav, profile } from '../data/site.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#home" className="logo" aria-label="Home" onClick={close}>{profile.initials}</a>
        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={close}>{n.label}</a>
          ))}
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer" className="nav-gh">
              <Github size={16} aria-hidden="true" /> GitHub
            </a>
          )}
        </nav>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}
