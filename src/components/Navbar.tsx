import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { navigation } from '../data/portfolio'
import { assetUrl } from '../lib/assets'

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [raised, setRaised] = useState(false)
  const [open, setOpen] = useState(false)
  const scrollMarker = useRef<HTMLSpanElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    setRaised(window.scrollY > 48)
    const marker = scrollMarker.current
    if (!marker || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => {
      setRaised(!entry.isIntersecting && entry.boundingClientRect.top < 0)
    })
    observer.observe(marker)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (pathname !== '/') {
      setActive('projects')
      return
    }

    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section[id]'))
    let observer: IntersectionObserver | undefined

    function observeSections() {
      observer?.disconnect()
      const marker = Math.round(window.innerHeight * .4)
      const current = [...sections].reverse().find(section => section.getBoundingClientRect().top <= marker)
      if (current) setActive(current.id)
      if (typeof IntersectionObserver === 'undefined') return

      // Observe the same 40% viewport line used for selecting the current
      // section, without querying every section on every scroll event.
      const bottom = Math.max(0, window.innerHeight - marker - 1)
      observer = new IntersectionObserver(entries => {
        const visible = entries.filter(entry => entry.isIntersecting)
        const latest = visible[visible.length - 1]
        if (latest) setActive(latest.target.id)
      }, { rootMargin: `-${marker}px 0px -${bottom}px 0px` })
      sections.forEach(section => observer?.observe(section))
    }

    observeSections()
    window.addEventListener('resize', observeSections, { passive: true })
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', observeSections)
    }
  }, [pathname])

  return (
    <>
      <span ref={scrollMarker} className="nav-scroll-marker" aria-hidden="true"/>
      <header className={raised || open ? 'raised' : ''} onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
        <div className="container bar">
          <Link className="brand" to="/#home" onClick={() => setOpen(false)}><img src={assetUrl('icon.svg')} alt="" width="44" height="30"/>Zhiqian</Link>
          <nav className={open ? 'open' : ''} aria-label="主导航">
            {navigation.map(({ id, label }) => (
              <Link key={id} to={'/#' + id} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</Link>
            ))}
          </nav>
          <Link className="button contact-link" to="/#contact" onClick={() => setOpen(false)}>联系我 <ArrowUpRight size={18} /></Link>
          <button className="menu" aria-label={open ? '收起导航' : '展开导航'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </header>
    </>
  )
}
