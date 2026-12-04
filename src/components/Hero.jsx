import { useRef } from 'react'
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap'
import { scrollToHash } from '../lib/scrollToHash'
import HeroObject from './HeroObject'
import HeroField from './HeroField'
import PillButton from './PillButton'

export default function Hero({ play }) {
  const root = useRef(null)

  // Intro: runs once the preloader hands over.
  useGSAP(
    () => {
      if (!play) return
      gsap.set('.hero__inner', { autoAlpha: 1 })
      if (prefersReducedMotion()) return

      const split = SplitText.create('.hero__title', { type: 'lines,chars', mask: 'lines' })
      gsap
        .timeline()
        .from(split.chars, { yPercent: 115, rotate: 8, duration: 1.2, ease: 'expo.out', stagger: 0.022 })
        .from('.hero__eyebrow', { y: 16, autoAlpha: 0, duration: 0.8 }, 0.2)
        .from('.hero__bottom > *', { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, '-=0.8')

      return () => split.revert()
    },
    { scope: root, dependencies: [play] },
  )

  // Scroll-linked: content drifts up and fades.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.hero__parallax', { yPercent: -18, opacity: 0.15, ease: 'none', scrollTrigger: st })
    },
    { scope: root },
  )

  return (
    <section className="hero" id="top" ref={root}>
      <HeroField />
      <div className="hero__parallax">
        <div className="hero__inner">
          <p className="hero__eyebrow">
            <span className="dot" /> Independent design &amp; motion studio
          </p>
          <h1 className="hero__title">
            We build brands that <em>refuse</em> to sit still.
          </h1>
          <div className="hero__bottom">
            <p className="hero__lede">
              Identity, websites and motion for founders who want to be remembered, not just noticed.
            </p>
            <PillButton href="#work" arrow="↓" strength={0.4} className="pill--hero" onClick={scrollToHash}>
              See our work
            </PillButton>
          </div>
        </div>
      </div>

      <HeroObject play={play} />
    </section>
  )
}
