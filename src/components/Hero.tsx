import { ArrowDown, ArrowDownRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { profile } from '../data/portfolio'
import { assetUrl } from '../lib/assets'
import ResumeButton from './ResumeButton'

export default function Hero() {
  const { hash } = useLocation()
  const isHomeEntry = !hash || hash === '#home'
  const heroSizes = '(max-width: 800px) max(116vw, 76vh), max(72vw, 116vh)'

  return (
    <section id="home" className="hero">
      <div className="hero-art" aria-hidden="true">
        <div className="hero-art-frame">
          <img
            src={assetUrl('/assets/hero-sculpture.webp')}
            srcSet={`${assetUrl('/assets/hero-sculpture-720.webp')} 720w, ${assetUrl('/assets/hero-sculpture.webp')} 1200w`}
            sizes={heroSizes}
            alt=""
            width="1200"
            height="1219"
            loading={isHomeEntry ? 'eager' : 'lazy'}
            fetchPriority={isHomeEntry ? 'high' : 'low'}
            decoding="async"
          />
        </div>
      </div>
      <div className="inner stage">
        <div className="hero-copy">
          <h1>
            <span className="hero-title-mask"><span className="hero-title-line">您好，我是</span></span>
            <span className="hero-title-mask"><span className="hero-title-line hero-title-name">{profile.name}</span></span>
          </h1>
          <p>暨南大学（211）硕士研一在读</p>
          <p>{profile.availability}</p>
          <div className="actions">
            <Link to="/#projects" className="button primary">查看作品 <ArrowDownRight size={20}/></Link>
            <ResumeButton />
          </div>
        </div>
      </div>
      <div className="container utilities">
        <Link to="/#about" className="scroll" aria-label="向下浏览关于我"><ArrowDown size={18}/> SCROLL DOWN</Link>
      </div>
    </section>
  )
}
