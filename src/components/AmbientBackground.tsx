import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { assetUrl } from '../lib/assets'

export default function AmbientBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [enabled, setEnabled] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [readyToPlay, setReadyToPlay] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    function syncPreference() {
      setEnabled(!preference.matches)
    }
    preference.addEventListener('change', syncPreference)
    return () => preference.removeEventListener('change', syncPreference)
  }, [])

  // Leave the opening poster in place while the main artwork is loading.
  // The background begins shortly afterwards and does not compete with it.
  useEffect(() => {
    const artwork = document.querySelector<HTMLImageElement>('.hero-art img')
    const nearHero = artwork && window.scrollY < window.innerHeight
    let startTimer: number | undefined

    function schedulePlayback() {
      window.clearTimeout(startTimer)
      startTimer = window.setTimeout(() => setReadyToPlay(true), 180)
    }

    if (nearHero && !artwork.complete) {
      artwork.addEventListener('load', schedulePlayback, { once: true })
      artwork.addEventListener('error', schedulePlayback, { once: true })
      startTimer = window.setTimeout(() => setReadyToPlay(true), 1500)
    } else {
      schedulePlayback()
    }

    return () => {
      window.clearTimeout(startTimer)
      artwork?.removeEventListener('load', schedulePlayback)
      artwork?.removeEventListener('error', schedulePlayback)
    }
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || failed) return

    let cancelled = false
    function syncPlayback() {
      if (!video) return
      if (!enabled || !readyToPlay || document.hidden) {
        video.pause()
        return
      }
      video.play().catch(() => {
        if (!cancelled && !document.hidden) setEnabled(false)
      })
    }
    syncPlayback()
    document.addEventListener('visibilitychange', syncPlayback)
    return () => {
      cancelled = true
      document.removeEventListener('visibilitychange', syncPlayback)
    }
  }, [enabled, failed, readyToPlay])

  return (
    <>
      <div className="ambient-background" aria-hidden="true">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={assetUrl('/assets/ambient.webp')}
          src={assetUrl('/assets/ambient.webm')}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
        />
      </div>
      {!failed && (
        <button
          type="button"
          className="pause ambient-toggle"
          aria-label={playing ? '暂停背景视频' : '播放背景视频'}
          title={playing ? '暂停背景视频' : '播放背景视频'}
          onClick={() => {
            if (playing) {
              setEnabled(false)
            } else {
              setReadyToPlay(true)
              setEnabled(true)
            }
          }}
        >
          {playing ? <Pause size={14} fill="currentColor"/> : <Play size={14} fill="currentColor"/>}
        </button>
      )}
    </>
  )
}
