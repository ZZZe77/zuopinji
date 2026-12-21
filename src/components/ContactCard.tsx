import { ArrowUp, Copy, Mail, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../data/portfolio'
import MotionTitle from './MotionTitle'
import ResumeButton from './ResumeButton'

type Props = { onNotice: (message: string) => void }

export function Contacts({ onNotice }: Props) {
  async function copy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value)
      onNotice(label + '已复制')
    } catch {
      onNotice('请手动复制' + label + ' ' + value)
    }
  }
  return <div className="contacts" data-motion-copy>
    {profile.contacts.map(({ key, value, protocol, label }) => <div key={key}>
      <a href={protocol + value}>{key === 'email' ? <Mail size={19}/> : <Phone size={18}/>}{value}</a>
      <button onClick={() => copy(label, value)} aria-label={'复制' + label}><Copy size={16}/></button>
    </div>)}
  </div>
}

export default function ContactCard({ onNotice }: Props) {
  return (
    <section id="contact" className="closing" data-motion-section>
      <div className="eyebrow">Contact</div>
      <MotionTitle>期待与您<span className="text-accent">交流</span></MotionTitle>
      <p data-motion-copy>{profile.availability}</p>
      <Contacts onNotice={onNotice} />
      <ResumeButton />
      <Link className="back" to="/#home" data-motion-copy>回到顶部 <ArrowUp size={16}/></Link>
    </section>
  )
}
