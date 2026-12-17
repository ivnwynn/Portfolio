import { Github } from 'lucide-react'
import { profile } from '../data/site.js'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-hello">Hi, I'm {profile.name}.</p>
          <h1>Building practical digital solutions through code.</h1>
          <p className="lead">
            I'm an aspiring developer focused on creating clean websites, useful applications, and
            solutions that help businesses work better.
          </p>
          <div className="actions">
            <a className="btn primary" href="#projects">View my projects</a>
            <a className="btn" href="#contact">Contact me</a>
            {profile.github && (
              <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">
                <Github size={16} aria-hidden="true" /> GitHub
              </a>
            )}
          </div>
        </div>
        <aside className="hero-card" aria-label="Quick profile">
          <div className="dots" aria-hidden="true"><span /><span /><span /></div>
          <pre>
{`const kaizo = {
  studying: "Computer Engineering",
  location: "Philippines",
  building: "web projects",
  learning: ["React", "cybersecurity"],
  openTo: "freelance work",
}`}
          </pre>
        </aside>
      </div>
    </section>
  )
}
