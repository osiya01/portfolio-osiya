import { useEffect, useRef, useState } from 'react'

const FRAME_W = 1280
const FRAME_H = 800

// Живое превью сайта в «окне браузера». Грузится только когда карточка видна на экране.
export default function ProjectPreview({ url, title }) {
  const boxRef = useRef(null)
  const [scale, setScale] = useState(0.3)
  const [active, setActive] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const el = boxRef.current
    if (!el) return

    const ro = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / FRAME_W)
    })
    ro.observe(el)

    let io
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(true)
            io.disconnect()
          }
        },
        { rootMargin: '250px' }
      )
      io.observe(el)
    } else {
      setActive(true)
    }

    return () => {
      ro.disconnect()
      if (io) io.disconnect()
    }
  }, [])

  const host = url.replace(/^https?:\/\//, '').replace(/\/$/, '')

  return (
    <div className="overflow-hidden rounded-xl border border-line/10 bg-bg/60">
      <div className="flex items-center gap-2 border-b border-line/10 px-3 py-2">
        <span className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-400/70" />
          <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
          <span className="h-2 w-2 rounded-full bg-green-400/70" />
        </span>
        <span className="mx-auto max-w-[70%] truncate rounded-md bg-line/[0.06] px-3 py-0.5 font-mono text-[10px] text-muted">
          {host}
        </span>
        <span className="w-9" />
      </div>

      <div ref={boxRef} className="relative aspect-[16/10] w-full overflow-hidden">
        {!loaded && (
          <div className="absolute inset-0 animate-pulse bg-line/[0.05]" />
        )}
        {active && (
          <iframe
            src={url}
            title={title}
            loading="lazy"
            tabIndex={-1}
            sandbox="allow-scripts allow-same-origin"
            onLoad={() => setLoaded(true)}
            style={{
              width: FRAME_W,
              height: FRAME_H,
              border: 0,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              pointerEvents: 'none',
              opacity: loaded ? 1 : 0,
              transition: 'opacity .5s ease',
            }}
          />
        )}
      </div>
    </div>
  )
}
