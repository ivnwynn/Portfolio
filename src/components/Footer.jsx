import { Github } from 'lucide-react'
import { profile } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}. {profile.tagline}</p>
        {profile.github && (
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={18} /></a>
        )}
      </div>
    </footer>
  )
}
