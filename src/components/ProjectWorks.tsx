import { useCallback, useEffect, useRef, useState } from 'react'
import { Maximize2, Play } from 'lucide-react'
import type { ProjectWork } from '../data/portfolio'
import { assetUrl } from '../lib/assets'
import MotionTitle from './MotionTitle'
import ImageLightbox from './ImageLightbox'

function previewSources(work: ProjectWork, sizes: string) {
  const src = assetUrl(work.preview)
  if (!work.thumbnail || !work.previewWidth) return { src }
  return {
    src,
    srcSet: `${assetUrl(work.thumbnail)} 400w, ${src} ${work.previewWidth}w`,
    sizes,
  }
}

export function ProjectWorksPreview({ works, animateGroup = false }: { works: readonly ProjectWork[]; animateGroup?: boolean }) {
  const images = works.filter(work => work.type === 'image' && work.imageGroup !== 'account')
  const videos = works.filter(work => work.type === 'video')
  const selected = videos.length > 0
    ? [...images.slice(0, 2), ...videos].slice(0, 3)
    : images.slice(0, 4)

  if (selected.length === 0) return null

  const previewSizes = `(max-width: 900px) ${Math.ceil(86 / selected.length)}vw, (min-width: 1950px) ${Math.ceil((animateGroup ? 840 : 950) / selected.length)}px, ${Math.ceil((animateGroup ? 44 : 51) / selected.length)}vw`

  return (
    <div className={selected.length === 1 ? 'works-preview works-preview--single' : 'works-preview'} style={{ gridTemplateColumns: `repeat(${selected.length}, minmax(0, 1fr))` }} data-motion-card={animateGroup || undefined}>
      {selected.map(work => (
        <div
          className={work.aspectRatio ? 'works-preview-item works-preview-item--original' : 'works-preview-item'}
          key={work.src}
          style={{ aspectRatio: work.aspectRatio }}
        >
          <img {...previewSources(work, previewSizes)} alt={work.title} loading="lazy" decoding="async" data-motion-image />
          {work.type === 'video' && (
            <span className="video-label"><Play size={13} fill="currentColor"/> 视频</span>
          )}
        </div>
      ))}
    </div>
  )
}

export function ProjectWorksGallery({ works, imageTitle = '图片作品', videoTitle = '短视频' }: {
  works: readonly ProjectWork[]
  imageTitle?: string
  videoTitle?: string
}) {
  const accountImages = works.filter(work => work.type === 'image' && work.imageGroup === 'account')
  const images = works.filter(work => work.type === 'image' && work.imageGroup !== 'account')
  const galleryImages = [...accountImages, ...images]
  const videos = works.filter(work => work.type === 'video')
  const galleryRef = useRef<HTMLElement>(null)
  const [readyPreviews, setReadyPreviews] = useState<ReadonlySet<string>>(() => new Set())
  const [selection, setSelection] = useState<{ index: number; thumbnail: HTMLImageElement | null } | null>(null)

  const getThumbnail = useCallback((work: ProjectWork) => {
    const tiles = galleryRef.current?.querySelectorAll<HTMLElement>('[data-gallery-preview]')
    const tile = Array.from(tiles ?? []).find(item => item.dataset.galleryPreview === work.src)
    return tile?.querySelector('img') ?? null
  }, [])

  const closeLightbox = useCallback(() => setSelection(null), [])

  useEffect(() => {
    const gallery = galleryRef.current
    if (!gallery) return
    const tiles = gallery.querySelectorAll<HTMLElement>('[data-gallery-preview]')

    if (typeof IntersectionObserver === 'undefined') {
      setReadyPreviews(new Set(Array.from(tiles, tile => tile.dataset.galleryPreview || '')))
      return
    }

    // Long project pages can contain a number of high-resolution previews.
    // Request them closer to the viewport than the browser's broad
    // native lazy-loading threshold.
    const observer = new IntersectionObserver(entries => {
      const keys: string[] = []
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        const key = (entry.target as HTMLElement).dataset.galleryPreview
        if (key) keys.push(key)
      }
      if (keys.length > 0) {
        setReadyPreviews(previous => new Set([...previous, ...keys]))
      }
    }, { rootMargin: '320px 0px' })
    tiles.forEach(tile => observer.observe(tile))
    return () => observer.disconnect()
  }, [works])

  if (works.length === 0) return null

  const columns = images.length === 4 ? 4 : 3
  const gallerySizes = `(max-width: 800px) 41vw, (max-width: 1150px) calc(${86 / columns}vw - 16px), (min-width: 1950px) ${Math.ceil((1560 - 28 * (columns - 1)) / columns)}px, calc(${81 / columns}vw - 16px)`

  function renderImage(work: ProjectWork, sizes: string) {
    return (
      <button
        className="work-tile poster-link"
        type="button"
        key={work.src}
        aria-label={`全屏查看${work.title}`}
        aria-haspopup="dialog"
        data-motion-card
        data-gallery-preview={work.src}
        onClick={event => setSelection({
          index: galleryImages.indexOf(work),
          thumbnail: event.currentTarget.querySelector('img'),
        })}
      >
        <span className="poster-image-frame">
          <img {...(readyPreviews.has(work.src) ? previewSources(work, sizes) : {})} alt={work.title} loading="lazy" decoding="async" style={{ aspectRatio: work.aspectRatio }} data-motion-image />
        </span>
        <span className="poster-caption">{work.title}<Maximize2 size={16} aria-hidden="true"/></span>
      </button>
    )
  }

  return (
    <section ref={galleryRef} className="works-gallery" aria-labelledby="works-heading" data-motion-section>
      <div className="works-heading">
        <MotionTitle id="works-heading">作品展示</MotionTitle>
        <small>{works.length} 件作品</small>
      </div>
      {accountImages.length > 0 && (
        <section className="works-group" aria-labelledby="account-heading">
          <h3 id="account-heading" data-motion-copy>账号截图 <small>{accountImages.length} 张</small></h3>
          <div className="account-grid">
            {accountImages.map(work => renderImage(work, '(min-width: 1358px) 1100px, 86vw'))}
          </div>
        </section>
      )}
      {videos.length > 0 && (
        <section className="works-group" aria-labelledby="video-heading">
          <h3 id="video-heading" data-motion-copy>{videoTitle} <small>{videos.length} 段</small></h3>
          <div className={`video-grid video-grid--${videos.length}`}>
            {videos.map(work => (
              <figure className="work-tile" key={work.src} data-motion-card>
                <video
                  className={work.videoFit === 'cover' ? 'work-video work-video--cover' : 'work-video'}
                  src={assetUrl(work.src)}
                  poster={assetUrl(work.preview)}
                  style={{ aspectRatio: work.aspectRatio }}
                  aria-label={work.title}
                  controls
                  playsInline
                  preload="none"
                />
                <figcaption>{work.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
      {images.length > 0 && (
        <section className="works-group" aria-labelledby="images-heading">
          <h3 id="images-heading" data-motion-copy>{imageTitle} <small>{images.length} 张</small></h3>
          <div className={images.length === 4 ? 'poster-grid poster-grid--four' : 'poster-grid'}>
            {images.map(work => renderImage(work, gallerySizes))}
          </div>
        </section>
      )}
      {selection && (
        <ImageLightbox images={galleryImages} initialIndex={selection.index} origin={selection.thumbnail} getThumbnail={getThumbnail} onClose={closeLightbox}/>
      )}
    </section>
  )
}
