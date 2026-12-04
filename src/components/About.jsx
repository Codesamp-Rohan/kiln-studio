import { useRef } from 'react'
import { gsap, SplitText, useGSAP } from '../lib/gsap'

export default function About() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Words light up as you scroll through the paragraph.
        const split = SplitText.create('.about__text', { type: 'words' })
        gsap.from(split.words, {
          opacity: 0.12,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: '.about__text', start: 'top 80%', end: 'bottom 45%', scrub: true },
        })

        // Visual wipes in, its inner art counter-scales.
        const tl = gsap.timeline({
          scrollTrigger: { trigger: '.about__visual', start: 'top 85%', end: 'top 30%', scrub: 1 },
        })
        tl.fromTo(
          '.about__visual',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' },
        ).from('.about__visual-art', { scale: 1.4, ease: 'none' }, 0)

        gsap.from('.about__label', {
          x: -30,
          autoAlpha: 0,
          duration: 1,
          scrollTrigger: { trigger: root.current, start: 'top 75%' },
        })
        return () => split.revert()
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section className="about section" id="about" ref={root}>
      <p className="about__label label">(01) — About</p>
      <div className="about__grid">
        <p className="about__text">
          Kiln is a small team of designers and engineers. We treat every brand like raw clay: shaped by
          strategy, fired with craft, and finished with motion that makes people stop scrolling. No templates,
          no handoff gaps. The people who design it are the people who build it.
        </p>
        <div className="about__visual">
          <div className="about__visual-art">
            <span className="blob blob--a" />
            <span className="blob blob--b" />
            <span className="about__visual-caption">Est. 2023 — Studio &amp; Remote</span>
          </div>
        </div>
      </div>
    </section>
  )
}
