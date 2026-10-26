import { useCallback, useEffect, useRef, useState } from 'react'
import { weddingConfig } from '../config/wedding'
import { Icon } from './Icon'
import { Dialog } from './Dialog'
import s from '../styles/site.module.css'
export function Music() {
  return weddingConfig.music.src ? <MusicPlayer /> : <MusicPending />
}
function MusicPending() {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  return (
    <div className={s.musicWrap}>
      <button
        data-music
        className={s.music}
        aria-label="背景音乐准备中"
        title={weddingConfig.music.title}
        onClick={() => setOpen(true)}
      >
        <Icon name="muted" />
        <span>音乐待启</span>
      </button>
      {open && (
        <Dialog title="婚礼背景音乐" onClose={close}>
          <span className={s.eyebrow}>OUR WEDDING SONG</span>
          <h2>{weddingConfig.music.title}</h2>
          <p className={s.shareIntro}>音乐准备中。我们想用这首歌，陪你一起走进我们的故事。</p>
          {weddingConfig.music.sourceUrl && (
            <a
              className={s.outlineButton}
              href={weddingConfig.music.sourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              在 QQ 音乐打开
              <Icon name="arrow" />
            </a>
          )}
        </Dialog>
      )}
    </div>
  )
}
function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null)
  const optedOut = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState('')
  const play = useCallback(() => {
    const el = audio.current
    if (!el) return
    el.volume = Math.min(1, Math.max(0, weddingConfig.music.volume))
    void el
      .play()
      .then(() => setError(''))
      .catch(() => {
        setError('请再次点击音乐按钮播放')
      })
  }, [])
  useEffect(() => {
    if (!weddingConfig.music.playOnFirstInteraction) return
    const firstInteraction = (event: Event) => {
      if ((event.target as Element).closest?.('[data-music]')) return
      if (!optedOut.current) play()
      window.removeEventListener('pointerdown', firstInteraction)
      window.removeEventListener('touchend', firstInteraction)
    }
    window.addEventListener('pointerdown', firstInteraction, { passive: true })
    window.addEventListener('touchend', firstInteraction, { passive: true })
    return () => {
      window.removeEventListener('pointerdown', firstInteraction)
      window.removeEventListener('touchend', firstInteraction)
    }
  }, [play])
  return (
    <div className={s.musicWrap}>
      <audio
        ref={audio}
        src={weddingConfig.music.src}
        loop
        preload="none"
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false)
          setError('音乐暂时无法播放，请稍后再试')
        }}
      />
      <button
        data-music
        className={`${s.music} ${playing ? s.musicPlaying : ''}`}
        aria-label={playing ? '暂停背景音乐' : '播放背景音乐'}
        aria-pressed={playing}
        title={weddingConfig.music.title}
        onClick={() => {
          if (playing) {
            optedOut.current = true
            audio.current?.pause()
          } else {
            optedOut.current = false
            play()
          }
        }}
      >
        <Icon name={playing ? 'music' : 'muted'} />
        <span>{playing ? '音乐开' : '音乐关'}</span>
      </button>
      {error && (
        <span className={s.musicError} role="status">
          {error}
        </span>
      )}
    </div>
  )
}
