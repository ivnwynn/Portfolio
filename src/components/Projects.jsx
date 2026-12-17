import Section from './Section.jsx'
import ProjectCard from './ProjectCard.jsx'
import { projects } from '../data/site.js'

export default function Projects() {
  return (
    <Section id="projects" title="Featured projects" intro="Selected work from my GitHub. Each one links to its repository.">
      <div className="grid two">
        {projects.map((p) => <ProjectCard key={p.title} project={p} />)}
      </div>
    </Section>
  )
}
