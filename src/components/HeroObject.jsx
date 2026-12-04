import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

// Real-time 3D sculpture for the hero. Three.js is loaded lazily so it
// never blocks first paint; GSAP drives the intro, scroll and pointer tilt.
export default function HeroObject({ play }) {
  const mount = useRef(null)
  const world = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    let teardown = () => { }

    Promise.all([import('three'), import('three/examples/jsm/environments/RoomEnvironment.js')])
      .then(([THREE, { RoomEnvironment }]) => {
        if (cancelled || !mount.current) return
        try {
          teardown = build(THREE, RoomEnvironment, mount.current, world)
          setReady(true)
        } catch (err) {
          console.warn('WebGL unavailable, showing fallback.', err)
        }
      })

    return () => {
      cancelled = true
      teardown()
    }
  }, [])

  // Grow the object in once the preloader hands over.
  useEffect(() => {
    if (play && ready) world.current?.reveal()
  }, [play, ready])

  return (
    <div className="hero-object" ref={mount}>
      <span className="hero-object__glow" />
    </div>
  )
}

function build(THREE, RoomEnvironment, el, world) {
  const still = prefersReducedMotion()

  // Renderer
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  el.prepend(renderer.domElement)

  // Scene, camera, studio lighting
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
  camera.position.set(0, 0, 9)

  const pmrem = new THREE.PMREMGenerator(renderer)
  const envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = envMap
  scene.environmentIntensity = 0.65

  const key = new THREE.DirectionalLight('#ffd2bd', 2.2)
  key.position.set(3, 4, 5)
  const rim = new THREE.DirectionalLight('#3d5bff', 3)
  rim.position.set(-5, -2, -3)
  scene.add(key, rim)

  // The object: a glossy, iridescent torus knot
  const geometry = new THREE.TorusKnotGeometry(1, 0.34, 360, 64, 2, 3)
  const material = new THREE.MeshPhysicalMaterial({
    color: '#ff4d1f',
    roughness: 0.2,
    metalness: 0.15,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    iridescence: 0.45,
    iridescenceIOR: 1.5,
  })
  const mesh = new THREE.Mesh(geometry, material)

  // rig = scroll transforms, tilt = pointer, mesh = idle spin
  const tilt = new THREE.Group()
  tilt.add(mesh)
  const rig = new THREE.Group()
  rig.add(tilt)
  scene.add(rig)
  rig.scale.setScalar(still ? 1 : 0.001)

  const render = () => renderer.render(scene, camera)

  // Fit the knot to the container at any size
  const resize = () => {
    const w = el.clientWidth
    const h = el.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    const viewH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z
    mesh.scale.setScalar(Math.min(viewH, viewH * camera.aspect) / 4.1)
    render()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(el)
  resize()

  const ctx = gsap.context(() => { })
  let visible = true
  const tick = (time, delta) => {
    if (!visible) return
    mesh.rotation.y += delta * 0.00035
    mesh.rotation.x += delta * 0.00012
    tilt.position.y = Math.sin(time * 0.9) * 0.08
    render()
  }

  let onPointer = null

  if (!still) {
    ctx.add(() => {
      // Only render while the hero is on screen
      gsap.timeline({
        scrollTrigger: {
          trigger: el.closest('.hero'),
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => (visible = self.isActive),
        },
      })

      // Scroll: the object turns, rises and the camera pushes in
      gsap
        .timeline({
          scrollTrigger: { trigger: el.closest('.hero'), start: 'top top', end: 'bottom top', scrub: 1.2 },
        })
        .to(rig.rotation, { x: Math.PI * 0.6, y: Math.PI * 0.9, ease: 'none' }, 0)
        .to(rig.position, { y: 0.9, ease: 'none' }, 0)
        .to(camera.position, { z: 7, ease: 'none' }, 0)
    })

    // Pointer: gentle tilt toward the cursor
    const tiltX = gsap.quickTo(tilt.rotation, 'x', { duration: 1.2, ease: 'power3' })
    const tiltY = gsap.quickTo(tilt.rotation, 'y', { duration: 1.2, ease: 'power3' })
    onPointer = (e) => {
      tiltY((e.clientX / window.innerWidth - 0.5) * 0.8)
      tiltX((e.clientY / window.innerHeight - 0.5) * 0.6)
    }
    window.addEventListener('pointermove', onPointer)
    gsap.ticker.add(tick)
  }

  world.current = {
    reveal: () =>
      ctx.add(() => {
        if (still) return render()
        gsap.to(rig.scale, { x: 1, y: 1, z: 1, duration: 2.2, ease: 'expo.out' })
        gsap.from(mesh.rotation, { y: -Math.PI * 1.5, duration: 2.6, ease: 'expo.out' })
        gsap.from('.hero-object__caption, .hero-object__glow', { autoAlpha: 0, duration: 1.4, delay: 0.6 })
      }),
  }

  return () => {
    gsap.ticker.remove(tick)
    if (onPointer) window.removeEventListener('pointermove', onPointer)
    ctx.revert()
    ro.disconnect()
    geometry.dispose()
    material.dispose()
    envMap.dispose()
    pmrem.dispose()
    renderer.dispose()
    renderer.domElement.remove()
    world.current = null
  }
}
