import { useLayoutEffect, useRef, useSyncExternalStore, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollToPlugin)

const ease = 'power4.out'
const motionQuery = '(prefers-reduced-motion: no-preference)'

function subscribeToMotionPreference(listener: () => void) {
  const preference = window.matchMedia(motionQuery)
  preference.addEventListener('change', listener)
  return () => preference.removeEventListener('change', listener)
}

export function useReducedMotionPreference() {
  return useSyncExternalStore(subscribeToMotionPreference, () => !window.matchMedia(motionQuery).matches)
}

function playOpening(hero: HTMLElement, curtain: HTMLDivElement, onComplete: () => void) {
  const panels = curtain.querySelectorAll<HTMLElement>('.opening-panel')
  const mark = curtain.querySelector('.opening-mark')
  const line = curtain.querySelector('.opening-rule')
  const art = hero.querySelector('.hero-art')
  const image = hero.querySelector('.hero-art img')
  const heading = hero.querySelectorAll('.hero-title-line')
  const paragraphs = hero.querySelectorAll('.hero-copy p')
  const actions = hero.querySelectorAll('.actions > *')
  const secondary = [hero.querySelector('.utilities'), document.querySelector('.ambient-toggle')].filter(Boolean)
  const navigation = document.querySelector('.bar')
  const hasEarlyMark = document.documentElement.classList.contains('boot-home')
  // When the HTML splash has already been painted, keep the same slow
  // reveal but overlap more of the logo hold with loading the page.
  const lead = hasEarlyMark ? .32 : 0
  const cue = (time: number) => time - lead

  hero.classList.remove('opening-pending')
  gsap.set(curtain, { autoAlpha: 1 })
  curtain.classList.remove('opening-visible')
  gsap.set(art, { clipPath: 'inset(0% 0% 0% 100%)' })
  gsap.set(image, { scale: 1.32, xPercent: 3 })
  gsap.set(heading, { yPercent: 115, scaleY: .68, skewY: 3, transformOrigin: 'left bottom' })
  gsap.set(paragraphs, { opacity: 0, y: 28, clipPath: 'inset(100% 0% 0% 0%)' })
  gsap.set(actions, { opacity: 0, y: 34, scale: .96, transition: 'none' })
  gsap.set(secondary, { opacity: 0, y: 18 })
  gsap.set(navigation, { opacity: 0, y: -35, transition: 'none' })

  const timeline = gsap.timeline({ defaults: { ease }, onComplete })
  timeline
    .fromTo(mark, { opacity: hasEarlyMark ? 1 : 0, y: hasEarlyMark ? 0 : 18, scale: hasEarlyMark ? 1 : .82 }, { opacity: 1, y: 0, scale: 1, duration: hasEarlyMark ? .3 : .55 }, 0)
    .fromTo(line, { scaleX: 0, opacity: 1 }, { scaleX: 1, opacity: 1, duration: hasEarlyMark ? .46 : .7, ease: 'power3.inOut' }, .02)
    .to(mark, { opacity: 0, y: -14, scale: .96, duration: .32, ease: 'power2.in' }, cue(.62))
    .to(line, { opacity: 0, duration: .32 }, cue(.7))
    .to(panels, { yPercent: index => index === 0 ? -101 : 101, duration: 1.05, ease: 'power4.inOut' }, cue(.72))
    .set(curtain, { autoAlpha: 0 }, cue(1.77))
    .to(art, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.45, ease: 'power3.inOut', clearProps: 'clipPath' }, cue(.72))
    .to(image, { scale: 1.17, xPercent: 0, duration: 1.85, clearProps: 'transform' }, cue(.8))
    .to(navigation, { opacity: 1, y: 0, duration: 1.05, clearProps: 'opacity,transform,transition' }, cue(1.05))
    .to(heading, { yPercent: 0, scaleY: 1, skewY: 0, duration: 1.45, stagger: .16, clearProps: 'transform' }, cue(1.04))
    .to(paragraphs, { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: .95, stagger: .09, clearProps: 'opacity,transform,clipPath' }, cue(1.54))
    .to(actions, { opacity: 1, y: 0, scale: 1, duration: .95, stagger: .12, clearProps: 'opacity,transform,transition' }, cue(1.92))
    .to(secondary, { opacity: 1, y: 0, duration: .8, stagger: .1, clearProps: 'opacity,transform' }, cue(2.12))
}

function prepareHeading(heading: HTMLElement, eyebrow: HTMLElement | null) {
  const text = heading.querySelector<HTMLElement>('.title-line')
  const timeline = gsap.timeline({
    paused: true,
    defaults: { ease },
    onComplete: () => {
      heading.classList.remove('motion-heading-pending')
      eyebrow?.classList.remove('motion-eyebrow-pending')
      text?.style.removeProperty('transform')
      eyebrow?.style.removeProperty('transform')
      eyebrow?.style.removeProperty('clip-path')
    },
  })

  if (eyebrow) {
    timeline.to(eyebrow, { x: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: .9 }, 0)
  }
  timeline.to(text, { y: 0, yPercent: 0, scaleY: 1, rotation: 0, skewX: 0, skewY: 0, duration: 1.38 }, .06)

  return timeline
}

function prepareItem(element: HTMLElement, onComplete: () => void) {
  const isCard = element.hasAttribute('data-motion-card')
  const images = element.querySelectorAll<HTMLElement>('[data-motion-image]')
  const timeline = gsap.timeline({
    paused: true,
    defaults: { ease },
    onComplete: () => {
      element.classList.remove('motion-item-pending')
      element.style.removeProperty('opacity')
      element.style.removeProperty('transform')
      images.forEach(image => image.style.removeProperty('transform'))
      onComplete()
    },
  })

  if (isCard) {
    timeline.to(element, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1.18,
    }, 0)
  } else {
    timeline.to(element, {
      opacity: 1, y: 0, duration: .92,
    }, 0)
  }

  if (images.length > 0) {
    timeline.to(images, {
      y: 0,
      yPercent: 0,
      scale: 1,
      duration: 1.3,
      stagger: .12,
    }, .23)
  }

  return timeline
}

type RevealSection = {
  heading: HTMLElement | null
  eyebrow: HTMLElement | null
  headingAnimation?: gsap.core.Timeline
  nextItemAt: number
}

// GSAP still handles each reveal and its easing. A single native observer
// waits until those elements approach the viewport before creating tweens.
function observeReveals(page: HTMLElement, context: gsap.Context) {
  if (typeof IntersectionObserver === 'undefined') return

  const pending = new Map<HTMLElement, { section: RevealSection; isHeading: boolean }>()
  const pendingElements = new Set<HTMLElement>()
  const running = new Map<HTMLElement, gsap.core.Timeline>()
  let disposed = false

  page.querySelectorAll<HTMLElement>('[data-motion-section]').forEach(element => {
    const heading = element.querySelector<HTMLElement>('[data-motion-title]')
    const eyebrow = element.querySelector<HTMLElement>('.eyebrow')
    const section: RevealSection = { heading, eyebrow, nextItemAt: 0 }

    if (heading) {
      pending.set(heading, { section, isHeading: true })
      pendingElements.add(heading)
      heading.classList.add('motion-heading-pending')
      if (eyebrow) {
        eyebrow.classList.add('motion-eyebrow-pending')
        pendingElements.add(eyebrow)
      }
    }

    element.querySelectorAll<HTMLElement>('[data-motion-card], [data-motion-copy]').forEach(item => {
      pending.set(item, { section, isHeading: false })
      pendingElements.add(item)
      item.classList.add('motion-item-pending')
    })
  })

  function startHeading(section: RevealSection, immediate = false) {
    const { heading, eyebrow } = section
    if (!heading) return
    if (section.headingAnimation) {
      if (immediate) section.headingAnimation.progress(1)
      return
    }

    observer.unobserve(heading)
    pending.delete(heading)
    section.headingAnimation = context.add(() => prepareHeading(heading, eyebrow))
    if (immediate) section.headingAnimation.progress(1)
    else section.headingAnimation.play()
  }

  function startItems(section: RevealSection, items: HTMLElement[], immediate = false) {
    startHeading(section, immediate)
    const now = performance.now() / 1000
    const titleLead = section.headingAnimation ? Math.max(0, .86 - section.headingAnimation.time()) : 0

    items.forEach(item => {
      if (!pending.has(item)) return
      observer.unobserve(item)
      pending.delete(item)
      const timeline = context.add(() => prepareItem(item, () => { running.delete(item) }))
      if (immediate) {
        timeline.progress(1)
        return
      }

      const startAt = Math.max(now + titleLead, section.nextItemAt)
      section.nextItemAt = startAt + .15
      running.set(item, timeline)
      timeline.delay(startAt - now).restart(true)
    })
  }

  const observer = new IntersectionObserver(entries => {
    if (disposed) return
    const batches = new Map<RevealSection, HTMLElement[]>()

    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const target = entry.target as HTMLElement
      const state = pending.get(target)
      if (!state) continue

      if (state.isHeading) {
        startHeading(state.section)
      } else {
        const batch = batches.get(state.section) ?? []
        batch.push(target)
        batches.set(state.section, batch)
      }
    }

    batches.forEach((items, section) => startItems(section, items))
  }, { rootMargin: '0px 0px 80px 0px' })

  pending.forEach((_, element) => observer.observe(element))

  function revealFocused(event: FocusEvent) {
    if (!(event.target instanceof Element)) return
    const item = event.target.closest<HTMLElement>('[data-motion-card], [data-motion-copy]')
    if (!item) return
    const state = pending.get(item)
    if (state) startItems(state.section, [item], true)
    else running.get(item)?.progress(1)
  }
  page.addEventListener('focusin', revealFocused)

  return () => {
    disposed = true
    observer.disconnect()
    page.removeEventListener('focusin', revealFocused)
    for (const element of pendingElements) {
      element.classList.remove('motion-heading-pending', 'motion-eyebrow-pending', 'motion-item-pending')
    }
  }
}

export function usePortfolioMotion(
  pageRef: RefObject<HTMLDivElement | null>,
  openingRef: RefObject<HTMLDivElement | null>,
  pathname: string,
) {
  const openingPlayed = useRef(false)

  useLayoutEffect(() => {
    const page = pageRef.current
    if (!page) return

    const media = gsap.matchMedia()
    media.add(motionQuery, context => {
      const hero = page.querySelector<HTMLElement>('.hero')
      const opening = openingRef.current
      const atHomeStart = window.scrollY < 8 && (!window.location.hash || window.location.hash === '#home')
      let firstFrame = 0
      let secondFrame = 0
      if (hero && opening && atHomeStart && !openingPlayed.current) {
        const run = () => playOpening(hero, opening, () => { openingPlayed.current = true })
        if (window.innerWidth > 800) {
          run()
        } else {
          opening.classList.add('opening-visible')
          hero.classList.add('opening-pending')
          firstFrame = requestAnimationFrame(() => {
            // Keep the lightweight opening mark visible while a narrower
            // device prepares the entrance timeline.
            secondFrame = requestAnimationFrame(() => context.add(run))
          })
        }
      }

      const cleanup = observeReveals(page, context)
      return () => {
        cancelAnimationFrame(firstFrame)
        cancelAnimationFrame(secondFrame)
        opening?.classList.remove('opening-visible')
        hero?.classList.remove('opening-pending')
        cleanup?.()
      }
    }, page)

    media.add('(min-width: 801px) and (prefers-reduced-motion: no-preference)', context => {
      const hero = page.querySelector('.hero')
      const frame = hero?.querySelector('.hero-art-frame')
      if (!hero || !frame) return

      let cancelled = false
      // Continuous scroll-linked animation is only needed for the desktop
      // hero. Load ScrollTrigger separately instead of on every route.
      const timer = window.setTimeout(() => {
        void import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
          if (cancelled) return
          gsap.registerPlugin(ScrollTrigger)
          context.add(() => gsap.to(frame, {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .85 },
          }))
        }).catch(() => {
          // If the optional parallax chunk fails, the artwork remains visible.
        })
      }, 350)
      return () => {
        cancelled = true
        window.clearTimeout(timer)
      }
    }, page)

    return () => media.revert()
  }, [pageRef, openingRef, pathname])
}
