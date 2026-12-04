import { scroller } from './gsap'

// Smooth-scroll anchor links through Lenis (falls back to native).
export const scrollToHash = (e) => {
  const hash = e.currentTarget.getAttribute('href')
  if (!hash?.startsWith('#')) return
  e.preventDefault()
  const target = document.querySelector(hash)
  if (scroller.lenis) scroller.lenis.scrollTo(target, { duration: 1.6 })
  else target?.scrollIntoView({ behavior: 'smooth' })
}
