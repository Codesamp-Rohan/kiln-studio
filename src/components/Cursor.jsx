import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

// Dot + trailing ring. Elements with data-cursor="Label" grow the ring and show the label.
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useGSAP(() => {
    if (window.matchMedia('(hover: none)').matches) return

    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50, autoAlpha: 0 })
    const dotX = gsap.quickTo(dot.current, 'x', { duration: 0.1, ease: 'power3' })
    const dotY = gsap.quickTo(dot.current, 'y', { duration: 0.1, ease: 'power3' })
    const ringX = gsap.quickTo(ring.current, 'x', { duration: 0.55, ease: 'power3' })
    const ringY = gsap.quickTo(ring.current, 'y', { duration: 0.55, ease: 'power3' })

    let shown = false
    const move = (e) => {
      if (!shown) {
        shown = true
        gsap.set([dot.current, ring.current], { x: e.clientX, y: e.clientY })
        gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.3 })
      }
      dotX(e.clientX)
      dotY(e.clientY)
      ringX(e.clientX)
      ringY(e.clientY)
    }

    const over = (e) => {
      const target = e.target.closest('[data-cursor], a, button')
      if (!target) return
      const text = target.dataset.cursor
      label.current.textContent = text || ''
      gsap.to(ring.current, {
        scale: text ? 3.2 : 1.8,
        backgroundColor: text ? 'var(--ember)' : 'transparent',
        borderColor: text ? 'var(--ember)' : 'var(--muted)',
        duration: 0.4,
      })
      gsap.to(dot.current, { scale: 0, duration: 0.3 })
    }

    const out = (e) => {
      const target = e.target.closest('[data-cursor], a, button')
      if (!target || target.contains(e.relatedTarget)) return
      gsap.to(ring.current, {
        scale: 1,
        backgroundColor: 'transparent',
        borderColor: 'var(--muted)',
        duration: 0.4,
      })
      gsap.to(dot.current, { scale: 1, duration: 0.3 })
      label.current.textContent = ''
    }

    window.addEventListener('pointermove', move)
    document.addEventListener('pointerover', over)
    document.addEventListener('pointerout', out)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      document.removeEventListener('pointerout', out)
    }
  })

  return (
    <>
      <div className="cursor-ring" ref={ring}>
        <span className="cursor-label" ref={label} />
      </div>
      <div className="cursor-dot" ref={dot} />
    </>
  )
}
