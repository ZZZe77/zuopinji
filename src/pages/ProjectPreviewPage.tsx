import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects, type Project } from '../data/portfolio'
import { ProjectWorksGallery, ProjectWorksPreview } from '../components/ProjectWorks'
import MotionTitle from '../components/MotionTitle'

export function ProjectPreviewPage({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return <main className="case inner">
    <Link to="/#projects"><ArrowLeft size={18}/>返回精选项目</Link>
    <div className={project.works.length > 0 ? 'case-top' : 'case-top case-top--text'} data-motion-section>
      <div>
        <div className="eyebrow">{project.date}</div>
        <MotionTitle as="h1">{project.name}</MotionTitle>
        <p data-motion-copy>{project.description}</p>
      </div>
      <ProjectWorksPreview works={project.works} animateGroup/>
    </div>
    {project.metrics.length > 0 && (
      <div className="metrics" data-motion-section>
        {project.metrics.map(([value, label]) => <div key={label} data-motion-copy><strong>{value}</strong><small>{label}</small></div>)}
      </div>
    )}
    <ProjectWorksGallery works={project.works} imageTitle={project.imageTitle} videoTitle={project.videoTitle}/>
    <article data-motion-section>
      {project.sections.map(([title, text]) => <section key={title} data-motion-card>
        <h2>{title}</h2><p>{text}</p>
      </section>)}
      <Link to={'/projects/' + next.id} data-motion-copy>下一项 · {next.name} <ArrowRight size={18}/></Link>
    </article>
  </main>
}

export function NotFoundPage() {
  return <main className="case inner"><h1>没有找到这个页面</h1><Link to="/">返回首页</Link></main>
}
