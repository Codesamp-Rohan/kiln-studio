import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { projects } from '../data'

function Art({ shape, title }) {
  return (
    <div className={`art art--${shape}`}>
      <span className="art__shape" />
      <span className="art__letter">{title[0]}</span>
    </div>
  )
}

export default function Work() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Desktop: pin the section and scroll the cards horizontally.
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const track = root.current.querySelector('.work__track')
        const distance = () => track.scrollWidth - window.innerWidth

        const scrollTween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.work__pin',
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => gsap.set('.work__progress-fill', { scaleX: self.progress }),
          },
        })

        // Parallax inside each card, tied to the horizontal movement.
        gsap.utils.toArray('.work-card').forEach((card) => {
          gsap.fromTo(
            card.querySelector('.art'),
            { xPercent: -10 },
            {
              xPercent: 10,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: scrollTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            },
          )
        })
      })

      // Mobile: simple staggered reveal.
      mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.work-card').forEach((card) => {
          gsap.from(card, {
            y: 60,
            autoAlpha: 0,
            duration: 1,
            scrollTrigger: { trigger: card, start: 'top 85%' },
          })
        })
      })

      // Hover: 3D tilt toward the pointer, art layers shift at different depths, light follows.
      mm.add('(hover: hover) and (prefers-reduced-motion: no-preference)', () => {
        const cleanups = gsap.utils.toArray('.work-card').map((card) => {
          const media = card.querySelector('.work-card__media')
          const shape = card.querySelector('.art__shape')
          const letter = card.querySelector('.art__letter')
          const glare = card.querySelector('.work-card__glare')
          const ease = { duration: 0.6, ease: 'power3.out' }
          const rx = gsap.quickTo(media, 'rotationX', ease)
          const ry = gsap.quickTo(media, 'rotationY', ease)
          const sx = gsap.quickTo(shape, 'x', ease)
          const sy = gsap.quickTo(shape, 'y', ease)
          const lx = gsap.quickTo(letter, 'x', ease)
          const ly = gsap.quickTo(letter, 'y', ease)

          const move = (e) => {
            const r = media.getBoundingClientRect()
            const px = (e.clientX - r.left) / r.width - 0.5
            const py = (e.clientY - r.top) / r.height - 0.5
            rx(-py * 14)
            ry(px * 14)
            sx(px * 40)
            sy(py * 40)
            lx(px * -70)
            ly(py * -30)
            glare.style.setProperty('--gx', `${(px + 0.5) * 100}%`)
            glare.style.setProperty('--gy', `${(py + 0.5) * 100}%`)
          }
          const leave = () => [rx, ry, sx, sy, lx, ly].forEach((to) => to(0))

          card.addEventListener('pointermove', move)
          card.addEventListener('pointerleave', leave)
          return () => {
            card.removeEventListener('pointermove', move)
            card.removeEventListener('pointerleave', leave)
          }
        })
        return () => cleanups.forEach((fn) => fn())
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section className="work" id="work" ref={root}>
      <div className="work__pin">
        <div className="work__head">
          <p className="label">(02) — Selected work</p>
          <p className="work__count">{String(projects.length).padStart(2, '0')} projects</p>
        </div>

        <div className="work__track">
          <div className="work__intro">
            <h2 className="work__title">
              Recent <em>fires</em>
            </h2>
            <p>A few projects we are proud of.</p>
          </div>

          {projects.map((p, i) => (
            <article
              className="work-card"
              key={p.title}
              data-cursor="View"
              style={{ '--c1': p.c1, '--c2': p.c2 }}
            >
              <div className="work-card__media">
                <Art shape={p.shape} title={p.title} />
                <span className="work-card__glare" />
                <span className="work-card__view">View project ↗</span>
              </div>
              <div className="work-card__meta">
                <span className="work-card__index">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.title}</h3>
                <span>
                  {p.type} · {p.year}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="work__progress">
          <div className="work__progress-fill" />
        </div>
      </div>
    </section>
  )
}
