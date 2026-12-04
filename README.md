# Kiln — Design & Motion Studio

A concept website for a fictional creative agency, built to show frontend and motion skills.

**Stack:** React 19 · Vite · GSAP 3 (ScrollTrigger, SplitText, `useGSAP`) · Three.js · Lenis smooth scroll · plain CSS

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## What's inside

| Section | Technique |
| --- | --- |
| Preloader | GSAP timeline: number counter, progress bar, staggered panel wipe that hands off to the hero |
| Custom cursor | `gsap.quickTo` dot + trailing ring; grows and shows a label over `[data-cursor]` elements |
| Nav | Hides on scroll down, shows on scroll up (ScrollTrigger direction); underline wipe on hover |
| Hero | SplitText char reveal with line masks, scroll-scrubbed parallax |
| 3D object | Three.js torus knot with a physical (clearcoat + iridescent) material. GSAP drives its intro, scroll rotation, camera push-in and pointer tilt |
| Marquee | Infinite loop whose speed and direction follow scroll velocity |
| About | Scroll-scrubbed word-by-word text reveal, clip-path image wipe |
| Work | Pinned horizontal scroll, `containerAnimation` parallax inside each card, progress bar |
| Services | Row reveals, floating preview that follows the pointer |
| Stats | Count-up numbers with `snap` |
| Contact | Masked char reveal, magnetic button, live local clock |

## Engineering notes

- All GSAP plugins are registered once in `src/lib/gsap.js`.
- Every animation lives in `useGSAP()` with a `scope`, so it is cleaned up on unmount and works under React StrictMode.
- `gsap.matchMedia()` gives the Work section a different layout on mobile and turns motion off for `prefers-reduced-motion`.
- Lenis is driven by GSAP's ticker so ScrollTrigger and smooth scroll stay in sync.
- Three.js is lazy-loaded with dynamic `import()`, renders only while the hero is on screen, caps pixel ratio at 2 and disposes all GPU resources on unmount.
- Project images are pure CSS, so there are no image assets to load.

Designed & built by Rohan Chaudhary.
