import { useCallback, useEffect, useRef, useState } from 'react'
import { weddingConfig } from '../config/wedding'
import { Dialog } from '../components/Dialog'
import { Icon } from '../components/Icon'
import { Photo } from '../components/Photo'
import s from '../styles/site.module.css'
export function Gallery() {
  const [index, setIndex] = useState<number | null>(null)
  const [expanded, setExpanded] = useState(false)
  const photos = weddingConfig.gallery
  const start = useRef<{ x: number; y: number } | null>(null)
  const close = useCallback(() => setIndex(null), [])
  const next = useCallback(
    (offset: number) =>
      setIndex((current) =>
        current === null ? null : (current + offset + photos.length) % photos.length,
      ),
    [photos.length],
  )
  useEffect(() => {
    if (index === null) return
    const key = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') next(-1)
      if (event.key === 'ArrowRight') next(1)
    }
    window.addEventListener('keydown', key)
    // 仅预载相邻大图，避免一次下载整个相册。
    for (const delta of [-1, 1]) {
      const img = new Image()
      img.src = photos[(index + delta + photos.length) % photos.length].src
    }
    return () => window.removeEventListener('keydown', key)
  }, [index, next, photos])
  if (!photos.length) return null
  return (
    <section className={s.gallerySection} id="gallery">
      <div className={s.sectionHeading} data-reveal>
        <span className={s.eyebrow}>A FEW OF OUR FAVORITE MOMENTS</span>
        <h2>把心动，定格成永远</h2>
        <p>镜头里的我们，日子里的爱。</p>
        <span className={s.handwritten}>Our memories</span>
      </div>
      <div className={`${s.galleryGrid} ${expanded ? s.galleryExpanded : ''}`}>
        {photos.slice(0, expanded ? photos.length : 6).map((photo, i) => (
          <button
            className={s.galleryPhoto}
            key={photo.src}
            onClick={() => setIndex(i)}
            aria-label={`查看照片 ${i + 1}：${photo.alt}`}
          >
            <Photo
              src={photo.thumbnail ?? photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              style={{ objectPosition: photo.position ?? 'center' }}
            />
            <span className={s.photoIndex}>
              {String(i + 1).padStart(2, '0')} <Icon name="plus" />
            </span>
          </button>
        ))}
      </div>
      {photos.length > 6 && (
        <button className={s.textButton} onClick={() => setExpanded(!expanded)}>
          {expanded ? '收起相册' : `翻阅完整相册 · ${photos.length} 张`}
          <Icon name={expanded ? 'close' : 'arrow'} />
        </button>
      )}
      {index !== null && (
        <Dialog title="婚纱照相册" onClose={close} wide>
          <div className={s.lightboxCount} aria-live="polite">
            {String(index + 1).padStart(2, '0')} <span>/ {photos.length}</span>
          </div>
          <div
            className={s.lightboxImage}
            onTouchStart={(event) => {
              if (event.touches.length === 1)
                start.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }
              else start.current = null
            }}
            onTouchEnd={(event) => {
              if (!start.current) return
              const dx = event.changedTouches[0].clientX - start.current.x,
                dy = event.changedTouches[0].clientY - start.current.y
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) next(dx > 0 ? -1 : 1)
              start.current = null
            }}
          >
            <Photo key={photos[index].src} src={photos[index].src} alt={photos[index].alt} eager />
          </div>
          <div className={s.lightboxBottom}>
            <button onClick={() => next(-1)} aria-label="上一张">
              <Icon name="arrow" style={{ transform: 'rotate(180deg)' }} />
            </button>
            <p>
              {photos[index].alt}
              <small>左右滑动，翻阅我们的时光</small>
            </p>
            <button onClick={() => next(1)} aria-label="下一张">
              <Icon name="arrow" />
            </button>
          </div>
        </Dialog>
      )}
    </section>
  )
}
