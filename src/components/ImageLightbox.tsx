import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import gsap from 'gsap'
import { ChevronLeft, ChevronRight, Minus, Plus, X } from 'lucide-react'
import type { ProjectWork } from '../data/portfolio'
import { assetUrl } from '../lib/assets'

type View = { scale: number; x: number; y: number }

const defaultView: View = { scale: 1, x: 0, y: 0 }
const maxZoom = 4

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function thumbnailTransform(frame: HTMLDivElement, dialog: HTMLDialogElement, thumbnail: HTMLImageElement | null) {
  if (!thumbnail?.naturalWidth || !frame.offsetWidth || !frame.offsetHeight) return null
  const source = thumbnail.getBoundingClientRect()
  const viewport = dialog.getBoundingClientRect()
  if (source.bottom <= viewport.top || source.top >= viewport.bottom || source.right <= viewport.left || source.left >= viewport.right) return null

  return {
    x: source.left + source.width / 2 - (viewport.left + viewport.width / 2),
    y: source.top + source.height / 2 - (viewport.top + viewport.height / 2),
    scale: Math.min(source.width / frame.offsetWidth, source.height / frame.offsetHeight),
  }
}

export default function ImageLightbox({ images, initialIndex, origin, getThumbnail, onClose }: {
  images: readonly ProjectWork[]
  initialIndex: number
  origin: HTMLImageElement | null
  getThumbnail: (work: ProjectWork) => HTMLImageElement | null
  onClose: () => void
}) {
  const [index, setIndex] = useState(initialIndex)
  const [loadedSource, setLoadedSource] = useState<string | null>(null)
  const [failedSource, setFailedSource] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const chromeRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<gsap.core.Timeline | gsap.core.Tween | null>(null)
  const closing = useRef(false)
  const view = useRef(defaultView)
  const drag = useRef<{ pointerId: number; x: number; y: number; start: View } | null>(null)
  const previousIndex = useRef(index)
  const direction = useRef(1)

  const work = images[index]
  const preview = getThumbnail(work)?.currentSrc || assetUrl(work.preview)

  const updateView = useCallback((next: View, animate: boolean) => {
    const frame = frameRef.current
    const image = imageRef.current
    if (!frame || !image) return

    const scale = Math.max(1, Math.min(maxZoom, next.scale))
    const maxX = frame.clientWidth * (scale - 1) / 2
    const maxY = frame.clientHeight * (scale - 1) / 2
    const bounded = {
      scale,
      x: Math.max(-maxX, Math.min(maxX, next.x)),
      y: Math.max(-maxY, Math.min(maxY, next.y)),
    }
    view.current = bounded
    setZoom(scale)

    gsap.killTweensOf(image)
    if (animate && !prefersReducedMotion()) {
      gsap.to(image, { ...bounded, duration: .22, ease: 'power2.out' })
    } else {
      gsap.set(image, bounded)
    }
  }, [])

  const zoomTo = useCallback((requested: number, point?: { x: number; y: number }) => {
    const frame = frameRef.current
    if (!frame || closing.current) return
    const current = view.current
    const scale = Math.max(1, Math.min(maxZoom, requested))
    const bounds = frame.getBoundingClientRect()
    const anchorX = point ? point.x - (bounds.left + bounds.width / 2) : 0
    const anchorY = point ? point.y - (bounds.top + bounds.height / 2) : 0
    const factor = scale / current.scale
    updateView({
      scale,
      x: anchorX + (current.x - anchorX) * factor,
      y: anchorY + (current.y - anchorY) * factor,
    }, true)
  }, [updateView])

  useLayoutEffect(() => {
    const dialog = dialogRef.current!
    const frame = frameRef.current!
    const backdrop = backdropRef.current!
    const chrome = chromeRef.current!
    const image = imageRef.current!
    const root = document.documentElement
    const previousOverflow = root.style.overflow
    const previousGutter = root.style.scrollbarGutter
    const previousFocus = origin?.closest('button') ?? document.activeElement

    if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = 'stable'
    root.style.overflow = 'hidden'
    dialog.showModal()

    if (prefersReducedMotion()) {
      gsap.set([backdrop, chrome], { opacity: 1 })
      gsap.set(frame, { ...defaultView, opacity: 1 })
    } else {
      const start = thumbnailTransform(frame, dialog, origin)
      const timeline = gsap.timeline()
      timeline.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: .45, ease: 'power2.out' }, 0)
      timeline.fromTo(frame, start ?? { scale: .93, opacity: 0 }, { ...defaultView, opacity: 1, duration: .68, ease: 'power4.out' }, 0)
      timeline.fromTo(chrome, { opacity: 0 }, { opacity: 1, duration: .35, ease: 'power2.out' }, .16)
      animationRef.current = timeline
    }

    return () => {
      animationRef.current?.kill()
      gsap.killTweensOf(image)
      dialog.close()
      root.style.overflow = previousOverflow
      root.style.scrollbarGutter = previousGutter
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus({ preventScroll: true })
    }
  }, [origin])

  useEffect(() => {
    const dialog = dialogRef.current!

    function onWheel(event: WheelEvent) {
      event.preventDefault()
      const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaMode === 2 ? event.deltaY * dialog.clientHeight : event.deltaY
      zoomTo(view.current.scale * Math.exp(-delta * .0025), { x: event.clientX, y: event.clientY })
    }

    function onResize() {
      if (!closing.current) updateView(view.current, false)
    }

    dialog.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('resize', onResize)
    return () => {
      dialog.removeEventListener('wheel', onWheel)
      window.removeEventListener('resize', onResize)
    }
  }, [updateView, zoomTo])

  useLayoutEffect(() => {
    if (previousIndex.current === index) return
    previousIndex.current = index
    if (prefersReducedMotion()) return
    animationRef.current = gsap.fromTo(frameRef.current, { x: direction.current * 18, opacity: .35 }, {
      x: 0, opacity: 1, duration: .3, ease: 'power3.out',
    })
  }, [index])

  function navigate(step: number) {
    if (closing.current || images.length < 2) return
    animationRef.current?.kill()
    gsap.set([backdropRef.current, chromeRef.current], { opacity: 1 })
    gsap.set(frameRef.current, { ...defaultView, opacity: 1 })
    drag.current = null
    updateView(defaultView, false)
    direction.current = step
    setIndex(current => (current + step + images.length) % images.length)
  }

  function requestClose() {
    if (closing.current) return
    closing.current = true
    if (prefersReducedMotion()) {
      onClose()
      return
    }

    animationRef.current?.kill()
    const frame = frameRef.current!
    const end = thumbnailTransform(frame, dialogRef.current!, getThumbnail(work))
    const timeline = gsap.timeline({ onComplete: onClose })
    timeline.to(imageRef.current, { ...defaultView, duration: .38, ease: 'power3.inOut', overwrite: true }, 0)
    timeline.to(frame, { ...(end ?? { scale: .93, opacity: 0 }), duration: .55, ease: 'power3.inOut' }, 0)
    timeline.to(chromeRef.current, { opacity: 0, duration: .22, ease: 'power2.out' }, 0)
    timeline.to(backdropRef.current, { opacity: 0, duration: .5, ease: 'power2.inOut' }, .05)
    animationRef.current = timeline
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (closing.current || view.current.scale <= 1 || event.button !== 0 || drag.current) return
    event.preventDefault()
    const image = event.currentTarget
    gsap.killTweensOf(image)
    const start = {
      scale: Number(gsap.getProperty(image, 'scaleX')),
      x: Number(gsap.getProperty(image, 'x')),
      y: Number(gsap.getProperty(image, 'y')),
    }
    view.current = start
    setZoom(start.scale)
    drag.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, start }
    image.setPointerCapture(event.pointerId)
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const active = drag.current
    if (closing.current || active?.pointerId !== event.pointerId) return
    updateView({
      scale: active.start.scale,
      x: active.start.x + event.clientX - active.x,
      y: active.start.y + event.clientY - active.y,
    }, false)
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.pointerId === event.pointerId) drag.current = null
  }

  function handleKey(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.altKey || event.metaKey || event.ctrlKey) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      navigate(event.key === 'ArrowLeft' ? -1 : 1)
    } else if (event.key === '+' || event.key === '=' || event.key === '-' || event.key === '0') {
      event.preventDefault()
      const scale = event.key === '0' ? 1 : view.current.scale * (event.key === '-' ? 1 / 1.25 : 1.25)
      zoomTo(scale)
    }
  }

  return (
    <dialog className="image-lightbox" ref={dialogRef} aria-labelledby="lightbox-title" onCancel={event => { event.preventDefault(); requestClose() }} onKeyDown={handleKey}>
      <div className="lightbox-backdrop" ref={backdropRef} aria-hidden="true" onClick={requestClose}/>
      <div className="lightbox-stage">
        <div className="lightbox-frame" ref={frameRef} style={{ '--image-ratio': work.aspectRatio ?? 3 / 4 } as CSSProperties}>
          <div
            className="lightbox-image"
            ref={imageRef}
            data-zoomed={zoom > 1}
            onDoubleClick={event => zoomTo(view.current.scale > 1 ? 1 : 2, { x: event.clientX, y: event.clientY })}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onLostPointerCapture={endDrag}
          >
            <img className="lightbox-preview" src={preview} alt="" aria-hidden="true" draggable={false}/>
            <img
              key={work.src}
              className={loadedSource === work.src ? 'lightbox-original is-ready' : 'lightbox-original'}
              src={assetUrl(work.src)}
              alt={work.title}
              draggable={false}
              onLoad={() => setLoadedSource(work.src)}
              onError={() => setFailedSource(work.src)}
            />
          </div>
        </div>
      </div>
      <div className="lightbox-chrome" ref={chromeRef}>
        <div className="lightbox-header">
          <div className="lightbox-caption" aria-live="polite">
            <span id="lightbox-title">{work.title}</span>
            <small>{index + 1} / {images.length}{failedSource === work.src && ' · 原图加载失败'}</small>
          </div>
          <button className="lightbox-icon lightbox-close" type="button" onClick={requestClose} aria-label="关闭图片" autoFocus><X size={24}/></button>
        </div>
        {images.length > 1 && (
          <>
            <button className="lightbox-icon lightbox-arrow lightbox-prev" type="button" onClick={() => navigate(-1)} aria-label="上一张图片"><ChevronLeft size={26}/></button>
            <button className="lightbox-icon lightbox-arrow lightbox-next" type="button" onClick={() => navigate(1)} aria-label="下一张图片"><ChevronRight size={26}/></button>
          </>
        )}
        <div className="lightbox-zoom">
          <button className="lightbox-icon" type="button" onClick={() => zoomTo(view.current.scale / 1.25)} disabled={zoom <= 1} aria-label="缩小图片"><Minus size={20}/></button>
          <button className="lightbox-reset" type="button" onClick={() => zoomTo(1)} aria-label="恢复原始比例" title="恢复原始比例">{Math.round(zoom * 100)}%</button>
          <button className="lightbox-icon" type="button" onClick={() => zoomTo(view.current.scale * 1.25)} disabled={zoom >= maxZoom} aria-label="放大图片"><Plus size={20}/></button>
        </div>
      </div>
    </dialog>
  )
}
