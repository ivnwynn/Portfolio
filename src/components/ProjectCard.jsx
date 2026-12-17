import { Github, ExternalLink } from 'lucide-react'

export default function ProjectCard({ project }) {
  const { title, description, tech, features, repo, demo, image } = project
  return (
    <article className="card project">
      <div className="project-media">
        {image ? <img src={image} alt={`Preview of ${title}`} loading="lazy" /> : <span aria-hidden="true">{title.charAt(0)}</span>}
      </div>
      <div className="project-body">
        <h3>{title}</h3>
        <p>{description}</p>
        {features.length > 0 && (
          <ul className="features">{features.map((f) => <li key={f}>{f}</li>)}</ul>
        )}
        {tech.length > 0 && (
          <ul className="chips small">{tech.map((t) => <li key={t}>{t}</li>)}</ul>
        )}
        <div className="actions">
          {repo ? (
            <a className="btn small" href={repo} target="_blank" rel="noreferrer">
              <Github size={15} aria-hidden="true" /> View on GitHub
            </a>
          ) : (
            <span className="btn small disabled" aria-disabled="true">Link coming soon</span>
          )}
          {demo && (
            <a className="btn small ghost" href={demo} target="_blank" rel="noreferrer">
              <ExternalLink size={15} aria-hidden="true" /> Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
