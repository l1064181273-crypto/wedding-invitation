import { useEffect } from 'react'
export function useReveal() {
  useEffect(() => {
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.remove('will-reveal')
            observer.unobserve(entry.target)
          }
      },
      { threshold: 0.08 },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      // 不让已在屏幕内的内容先隐藏，避免首屏闪动。
      if (el.getBoundingClientRect().top > window.innerHeight) el.classList.add('will-reveal')
      observer.observe(el)
    })
    return () => {
      observer.disconnect()
      document.querySelectorAll('.will-reveal').forEach((el) => el.classList.remove('will-reveal'))
    }
  }, [])
}
