import { Globe, Wrench, LayoutDashboard, Workflow } from 'lucide-react'
import Section from './Section.jsx'
import { services } from '../data/site.js'

const icons = { Globe, Wrench, LayoutDashboard, Workflow }

export default function Services() {
  return (
    <Section id="services" title="Services" intro="What I'm offering as I grow my freelance work, within my current skills.">
      <div className="grid two">
        {services.map((s) => {
          const Icon = icons[s.icon]
          return (
            <article key={s.title} className="card service">
              <Icon size={22} aria-hidden="true" />
              <h3>{s.title}</h3>
              <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
