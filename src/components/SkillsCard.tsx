import { ChartNoAxesCombined, CodeXml, PanelsTopLeft, Radio } from 'lucide-react'
import { skillGroups } from '../data/portfolio'

const icons = [PanelsTopLeft, Radio, ChartNoAxesCombined, CodeXml]

export default function SkillsCard() {
  return <div className="skills-grid">
    {skillGroups.map(({ title, description, tools }, i) => {
      const Icon = icons[i]
      return <article key={title} data-motion-card>
        <Icon size={34} strokeWidth={1.8} />
        <h3>{title}</h3>
        <p>{description}</p>
        <small>{tools}</small>
      </article>
    })}
  </div>
}
