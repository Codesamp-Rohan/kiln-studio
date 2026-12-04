import { useEffect, useRef, useState } from 'react'
import { gsap, SplitText, useGSAP } from '../lib/gsap'
import PillButton from './PillButton'

const timeNow = () =>
  new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' })

export default function Footer() {
  const root = useRef(null)
  const [time, setTime] = useState(timeNow)

  useEffect(() => {
    const id = setInterval(() => setTime(timeNow()), 15000)
    return () => clearInterval(id)
  }, [])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = SplitText.create('.contact__title', { type: 'words,chars', mask: 'chars' })
        gsap.from(split.chars, {
          yPercent: 100,
          duration: 1.2,
          stagger: 0.05,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.contact__title', start: 'top 85%', toggleActions: 'play none none reverse' },
        })
        gsap.from('.contact__button', {
          scale: 0,
          rotate: -45,
          duration: 1.2,
          ease: 'back.out(1.6)',
          scrollTrigger: { trigger: '.contact__title', start: 'top 70%' },
        })
        return () => split.revert()
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <footer className="contact" id="contact" ref={root}>
      <p className="label">(04) — Contact</p>
      <div className="contact__main">
        <h2 className="contact__title">Let’s talk</h2>
        <PillButton
          href="mailto:hello@kiln.studio"
          strength={0.5}
          className="contact__button pill--contact"
          data-cursor="Say hi"
        >
          Start a project
        </PillButton>
      </div>

      <div className="contact__bottom">
        <div>
          <p className="label">Email</p>
          <a href="mailto:hello@kiln.studio" className="contact__link">
            hello@kiln.studio
          </a>
        </div>
        <div>
          <p className="label">Socials</p>
          <div className="contact__socials">
            <a href="#" className="contact__link">
              Instagram
            </a>
            <a href="#" className="contact__link">
              Dribbble
            </a>
            <a href="#" className="contact__link">
              LinkedIn
            </a>
          </div>
        </div>
        <div>
          <p className="label">Local time</p>
          <p className="contact__link">{time} IST</p>
        </div>
      </div>

      <p className="contact__credit">
        Concept site designed &amp; built by Rohan Chaudhary — React, GSAP, Lenis.
      </p>
    </footer>
  )
}
