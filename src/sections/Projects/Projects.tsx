import { projects } from './projects.data'
import ProjectCard from './ProjectCard'
import './Projects.css'

export default function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="projects">
        {projects.map((p) => <ProjectCard key={p.name} project={p} />)}
      </div>
    </section>
  )
}
