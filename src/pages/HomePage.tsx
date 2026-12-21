import { BriefcaseBusiness } from 'lucide-react'
import ContactCard, { Contacts } from '../components/ContactCard'
import Hero from '../components/Hero'
import Portrait from '../components/Portrait'
import ProjectCard from '../components/ProjectCard'
import MotionTitle from '../components/MotionTitle'
import SkillsCard from '../components/SkillsCard'
import { experiences, projects } from '../data/portfolio'

export default function HomePage({ onNotice }: { onNotice: (message: string) => void }) {
  return <main>
    <Hero />
    <section id="about" className="block" data-motion-section>
      <div className="inner bio">
        <div className="photo" data-motion-card><Portrait/><b>WANG ZHIQIAN</b></div>
        <div>
          <div className="eyebrow">About me</div>
          <MotionTitle>关于我</MotionTitle>
          <p data-motion-copy>我是王志谦，暨南大学会计硕士研一在读，对产品、运营、市场营销类工作有浓厚的兴趣，主要有以下经历：</p>
          <div className="experience-list">
            {experiences.map(({ title, date, context, description }) => (
              <div className="experience" key={title} data-motion-card>
                <h3><BriefcaseBusiness size={21}/>{title}<span>{date}</span></h3>
                <small>{context}</small>
                <p>{description}</p>
              </div>
            ))}
          </div>
          <Contacts onNotice={onNotice}/>
        </div>
      </div>
    </section>
    <section id="projects" className="block" data-motion-section>
      <div className="inner">
        <div className="eyebrow">Selected work</div>
        <MotionTitle>精选项目</MotionTitle>
        <div className="project-grid">
          {projects.map(project => <ProjectCard key={project.id} project={project}/>)}
        </div>
      </div>
    </section>
    <section id="skills" className="block" data-motion-section>
      <div className="inner">
        <div className="eyebrow">Strengths</div>
        <MotionTitle>个人优势</MotionTitle>
        <SkillsCard/>
      </div>
    </section>
    <ContactCard onNotice={onNotice} />
  </main>
}
