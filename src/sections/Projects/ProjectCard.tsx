import type { Project } from './projects.data'
import './ProjectCard.css'

export default function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="project-card">
      {p.image ? (
        <img className="project-image" src={p.image} alt={`Screenshot of ${p.name}`} loading="lazy" />
      ) : (
        <div className="project-image project-image-empty" aria-hidden="true">{p.name[0]}</div>
      )}
      <h3>{p.name}</h3>
      <p>{p.description}</p>
      <p className="tech">{p.tech.join(', ')}</p>
      {(p.link || p.code) && (
        <p className="links">
          {p.link && <a href={p.link}>View project</a>}
          {p.code && <a href={p.code}>Source code</a>}
        </p>
      )}
    </article>
  )
}
