import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { scrollToHash } from '../lib/scrollToHash'
import PillButton from './PillButton'

const links = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
]

export default function Nav() {
  const root = useRef(null)

  useGSAP(
    () => {
      // Hide on scroll down, reveal on scroll up.
      const hide = gsap.to(root.current, {
        yPercent: -120,
        duration: 0.4,
        ease: 'power2.inOut',
        paused: true,
      })
      ScrollTrigger.create({
        start: 120,
        end: 'max',
        onUpdate: (self) => (self.direction === 1 ? hide.play() : hide.reverse()),
        onLeaveBack: () => hide.reverse(),
      })

      // Underline wipe on hover.
      const cleanups = gsap.utils.toArray('.nav__link').map((link) => {
        const line = link.querySelector('.nav__line')
        const enter = () =>
          gsap.fromTo(line, { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: 0.4 })
        const leave = () => gsap.to(line, { scaleX: 0, transformOrigin: 'right', duration: 0.4 })
        link.addEventListener('mouseenter', enter)
        link.addEventListener('mouseleave', leave)
        return () => {
          link.removeEventListener('mouseenter', enter)
          link.removeEventListener('mouseleave', leave)
        }
      })
      return () => cleanups.forEach((fn) => fn())
    },
    { scope: root },
  )

  return (
    <header className="nav" ref={root}>
      <a href="#top" className="nav__logo" onClick={scrollToHash}>
        Kiln<sup>®</sup>
      </a>
      <nav>
        <ul className="nav__links">
          {links.map((l) => (
            <li key={l.href}>
              <a className="nav__link" href={l.href} onClick={scrollToHash}>
                {l.label}
                <span className="nav__line" />
              </a>
            </li>
          ))}
          <li>
            <PillButton href="#contact" className="pill--nav" onClick={scrollToHash}>
              Let’s talk
            </PillButton>
          </li>
        </ul>
      </nav>
    </header>
  )
}
