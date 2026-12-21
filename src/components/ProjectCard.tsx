import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/portfolio'
import { ProjectWorksPreview } from './ProjectWorks'

export default function ProjectCard({ project }: { project: Project }) {
  const hasWorks = project.works.length > 0

  return (
    <Link className={hasWorks ? 'project project--with-works' : 'project'} to={'/projects/' + project.id} data-motion-card>
      <div className="summary">
        <small>{project.context}</small>
        <h3>{project.name}</h3>
        <p>{project.cardDescription}</p>
        <div className="project-footer">
          <strong>查看项目 <ArrowUpRight size={18}/></strong>
          {hasWorks && <small>{project.works.length} 件作品</small>}
        </div>
      </div>
      {hasWorks && <ProjectWorksPreview works={project.works}/>}
    </Link>
  )
}

