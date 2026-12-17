import Section from './Section.jsx'
import { about, interests } from '../data/site.js'

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="about">
        <div className="about-text">
          {about.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div>
          <h3>Currently interested in</h3>
          <ul className="chips">
            {interests.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>
      </div>
    </Section>
  )
}
