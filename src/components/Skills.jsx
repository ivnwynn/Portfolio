import Section from './Section.jsx'
import { skills } from '../data/site.js'

export default function Skills() {
  return (
    <Section id="skills" title="Skills and technologies" intro="Tools I've actually used in my coursework and projects.">
      <div className="skills">
        {skills.map((s) => (
          <div key={s.group} className="skill-group">
            <h3>{s.group}</h3>
            <ul className="chips">
              {s.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
