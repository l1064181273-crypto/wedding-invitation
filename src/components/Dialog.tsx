import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Icon } from './Icon'
import s from '../styles/site.module.css'
export function Dialog({
  title,
  onClose,
  children,
  wide = false,
}: {
  title: string
  onClose: () => void
  children: ReactNode
  wide?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const scrollY = window.scrollY
    const old = {
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
    }
    document.body.style.position = 'fixed'
    document.body.style.top = `-${scrollY}px`
    document.body.style.width = '100%'
    const panel = ref.current
    panel?.focus()
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab' || !panel) return
      const all = [
        ...panel.querySelectorAll<HTMLElement>(
          'a[href], button, input, textarea, select, [tabindex="0"]',
        ),
      ].filter((el) => !el.hasAttribute('disabled') && el.getClientRects().length > 0)
      const first = all[0],
        last = all[all.length - 1]
      if (!first) {
        event.preventDefault()
        return
      }
      if (
        event.shiftKey &&
        (document.activeElement === first || document.activeElement === panel)
      ) {
        event.preventDefault()
        last.focus()
      } else if (
        !event.shiftKey &&
        (document.activeElement === last || document.activeElement === panel)
      ) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', keydown)
    return () => {
      document.removeEventListener('keydown', keydown)
      Object.assign(document.body.style, old)
      window.scrollTo(0, scrollY)
      previous?.focus({ preventScroll: true })
    }
  }, [onClose])
  return createPortal(
    <div
      className={`${s.dialogBackdrop} ${wide ? s.lightboxBackdrop : ''}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className={wide ? s.lightbox : s.dialog}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        ref={ref}
      >
        <button className={s.dialogClose} onClick={onClose} aria-label="关闭">
          <Icon name="close" />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  )
}
