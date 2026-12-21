import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Info, X } from 'lucide-react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import AmbientBackground from './components/AmbientBackground'
import { profile, projects } from './data/portfolio'
import HomePage from './pages/HomePage'
import { NotFoundPage, ProjectPreviewPage } from './pages/ProjectPreviewPage'
import { assetUrl } from './lib/assets'
import { usePortfolioMotion, useReducedMotionPreference } from './lib/portfolioMotion'

export default function App() {
  const location = useLocation()
  const reducedMotion = useReducedMotionPreference()
  const previousPath = useRef(location.pathname)
  const previousLocation = useRef<string | null>(null)
  const pageRef = useRef<HTMLDivElement>(null)
  const openingRef = useRef<HTMLDivElement>(null)
  const [notice, setNotice] = useState<{ message: string } | null>(null)

  useLayoutEffect(() => {
    const changedPage = previousPath.current !== location.pathname
    const firstNavigation = previousLocation.current === null
    previousPath.current = location.pathname
    previousLocation.current = location.key
    const sectionId = location.hash.slice(1)
    const target = sectionId && document.getElementById(sectionId)

    if (target) {
      if (reducedMotion || changedPage || firstNavigation) {
        target.scrollIntoView({ block: 'start', behavior: 'instant' })
      } else {
        const tween = gsap.to(window, {
          scrollTo: { y: target, autoKill: true },
          duration: 1.05,
          ease: 'power3.inOut',
          overwrite: 'auto',
        })
        return () => { tween.kill() }
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [location.key, location.pathname, location.hash, reducedMotion])

  usePortfolioMotion(pageRef, openingRef, location.pathname)

  useEffect(() => {
    const project = projects.find((item) => `/projects/${item.id}` === location.pathname)
    document.title = project ? `${project.name} | ${profile.name}` : `${profile.name} | 产品与运营作品集`
  }, [location.pathname])

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(null), 3600)
    return () => window.clearTimeout(timeout)
  }, [notice])

  return (
    <>
      <AmbientBackground />
      <Navbar />
      <div key={location.pathname} ref={pageRef} className="route-page">
        <Routes>
          <Route path="/" element={<HomePage onNotice={(message) => setNotice({ message })} />} />
          {projects.map((project) => <Route key={project.id} path={`/projects/${project.id}`} element={<ProjectPreviewPage project={project} />} />)}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <div className="opening-screen" ref={openingRef} aria-hidden="true">
        <div className="opening-panel opening-panel--top"/>
        <div className="opening-panel opening-panel--bottom"/>
        <div className="opening-mark"><img src={assetUrl('icon.svg')} alt=""/></div>
        <div className="opening-rule"/>
      </div>
      <div className="toast-region" aria-live="polite" aria-atomic="true">
          {notice && <div className="notice-toast">
            <Info size={20} aria-hidden="true" /><span>{notice.message}</span>
            <button type="button" onClick={() => setNotice(null)} aria-label="关闭提示"><X size={18} aria-hidden="true" /></button>
          </div>}
      </div>
    </>
  )
}

