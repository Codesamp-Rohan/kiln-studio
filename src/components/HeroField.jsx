import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/gsap'

const GAP = 28
const RADIUS = 160
const PUSH = 26

// Dot grid behind the hero: dots near the pointer are pushed away and warm to ember.
export default function HeroField() {
  const canvas = useRef(null)

  useEffect(() => {
    const el = canvas.current
    const ctx = el.getContext('2d')
    const reduced = prefersReducedMotion()
    const pointer = { x: -9999, y: -9999 }
    let dots = []
    let w = 0
    let h = 0
    let raf = 0
    let visible = true

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = el.clientWidth
      h = el.clientHeight
      el.width = w * dpr
      el.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dots = []
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) dots.push({ ox: x, oy: y, x, y, heat: 0 })
      }
      if (reduced) draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const d of dots) {
        const dx = d.ox - pointer.x
        const dy = d.oy - pointer.y
        const dist = Math.hypot(dx, dy)
        const f = reduced ? 0 : Math.max(0, 1 - dist / RADIUS)
        const tx = d.ox + (dist ? (dx / dist) * f * PUSH : 0)
        const ty = d.oy + (dist ? (dy / dist) * f * PUSH : 0)
        d.x += (tx - d.x) * 0.12
        d.y += (ty - d.y) * 0.12
        d.heat += (f - d.heat) * 0.1

        ctx.fillStyle = d.heat > 0.02 ? `rgba(255, 77, 31, ${0.25 + d.heat * 0.75})` : 'rgba(236, 232, 225, 0.14)'
        ctx.beginPath()
        ctx.arc(d.x, d.y, 1.1 + d.heat * 1.8, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = () => {
      if (visible) draw()
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
    }
    const onLeave = () => {
      pointer.x = pointer.y = -9999
    }

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    io.observe(el)
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    resize()

    if (!reduced) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.documentElement.addEventListener('pointerleave', onLeave)
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas className="hero-field" ref={canvas} aria-hidden="true" />
}
