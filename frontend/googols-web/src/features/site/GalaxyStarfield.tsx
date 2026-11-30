import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'

type CustomStyle = CSSProperties & Record<string, string | number>

type Star = {
  id: number
  left: number
  top: number
  size: number
  duration: number
  delay: number
  opacity: number
  scale: number
  color: string
  shadow: string
}

type ShootingStar = {
  id: number
  left: number
  top: number
  angle: string
  x: string
  y: string
  duration: number
  length: number
  brightness: number
}

const STAR_COUNT = 160

type NetworkNode = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  alpha: number
}

/** Small deterministic PRNG so the star field stays stable between renders. */
function createRandom(seed: number) {
  let value = seed
  return () => {
    value |= 0
    value = (value + 0x6d2b79f5) | 0
    let t = Math.imul(value ^ (value >>> 15), 1 | value)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function createStars(seed: number): Star[] {
  const random = createRandom(seed)

  return Array.from({ length: STAR_COUNT }, (_, id) => {
    const bright = random() > 0.86
    const glow = bright || random() > 0.78
    const cool = random() > 0.72

    return {
      id,
      left: random() * 100,
      top: random() * 100,
      size: bright ? 2 + random() * 1.3 : 0.8 + random() * 1.3,
      duration: 2.4 + random() * 5.5,
      delay: -random() * 9,
      opacity: bright ? 0.85 + random() * 0.15 : 0.25 + random() * 0.55,
      scale: bright ? 1.1 + random() * 0.35 : 1,
      color: cool ? 'rgb(226 232 255)' : '#ffffff',
      shadow: glow
        ? '0 0 4px 1px rgb(191 219 254 / 0.75), 0 0 10px 2px rgb(96 165 250 / 0.35)'
        : 'none',
    }
  })
}

function createShootingStar(id: number): ShootingStar {
  const random = Math.random
  const reverse = random() < 0.15
  const distance = 40 + random() * 50
  const angle = reverse ? 35 + random() * 15 : 125 + random() * 20
  const vertical = distance * Math.tan(((angle - 90) * Math.PI) / 180)

  return {
    id,
    left: reverse ? -5 + random() * 25 : 40 + random() * 60,
    top: -10 + random() * 55,
    angle: `${angle}deg`,
    x: `${reverse ? distance : -distance}vw`,
    y: `${Math.abs(vertical)}vh`,
    duration: 1400 + random() * 1400,
    length: 90 + random() * 110,
    brightness: 0.7 + random() * 0.3,
  }
}

function starStyle(star: Star): CustomStyle {
  return {
    '--star-left': `${star.left}%`,
    '--star-top': `${star.top}%`,
    '--star-size': `${star.size}px`,
    '--star-duration': `${star.duration}s`,
    '--star-delay': `${star.delay}s`,
    '--star-opacity': star.opacity,
    '--star-scale': star.scale,
    '--star-color': star.color,
    '--star-shadow': star.shadow,
  }
}

function shootingStyle(star: ShootingStar): CustomStyle {
  return {
    '--shoot-left': `${star.left}%`,
    '--shoot-top': `${star.top}%`,
    '--shoot-angle': star.angle,
    '--shoot-x': star.x,
    '--shoot-y': star.y,
    '--shoot-duration': `${star.duration}ms`,
    '--shoot-length': `${star.length}px`,
    '--shoot-brightness': star.brightness,
  }
}

/**
 * Slow drifting constellation on a canvas. Only a small set of "network" stars is
 * drawn, with faint links between nearby nodes. The loop pauses when the tab is
 * hidden and is cleaned up on unmount.
 */
function useStarNetwork(enabled: boolean, seed: number) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const motionQuery = typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null
    if (motionQuery?.matches) return

    const random = createRandom(seed + 91)
    let nodes: NetworkNode[] = []
    let width = 0
    let height = 0
    let linkDistance = 110
    let frame = 0
    let lastTime = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      if (!width || !height) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      linkDistance = Math.min(130, Math.max(80, width * 0.13))

      const count = width < 640 ? 14 : width < 1000 ? 20 : 26
      nodes = Array.from({ length: count }, () => ({
        x: random() * width,
        y: random() * height,
        vx: (random() - 0.5) * 0.24,
        vy: (random() - 0.5) * 0.24,
        radius: 0.9 + random() * 1.2,
        alpha: 0.35 + random() * 0.45,
      }))
    }

    const draw = (time: number) => {
      frame = window.requestAnimationFrame(draw)
      if (!lastTime) lastTime = time
      const step = Math.min((time - lastTime) / 16.67, 2)
      lastTime = time

      ctx.clearRect(0, 0, width, height)
      for (const node of nodes) {
        node.x += node.vx * step
        node.y += node.vy * step
        if (node.x < 0 || node.x > width) node.vx *= -1
        if (node.y < 0 || node.y > height) node.vy *= -1
        node.x = Math.max(0, Math.min(width, node.x))
        node.y = Math.max(0, Math.min(height, node.y))
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distance = Math.hypot(dx, dy)
          if (distance > linkDistance) continue
          ctx.strokeStyle = `rgba(165, 180, 252, ${((1 - distance / linkDistance) * 0.32).toFixed(3)})`
          ctx.lineWidth = 0.7
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
        ctx.fillStyle = `rgba(226, 232, 255, ${a.alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const start = () => {
      if (frame) return
      lastTime = 0
      frame = window.requestAnimationFrame(draw)
    }
    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame)
      frame = 0
    }
    const onVisibility = () => (document.hidden ? stop() : start())
    const onMotionChange = () => {
      if (motionQuery?.matches) stop()
    }

    resize()
    start()
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize)
    observer?.observe(canvas)
    document.addEventListener('visibilitychange', onVisibility)
    motionQuery?.addEventListener?.('change', onMotionChange)

    return () => {
      stop()
      observer?.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      motionQuery?.removeEventListener?.('change', onMotionChange)
    }
  }, [enabled, seed])

  return canvasRef
}

/**
 * Lightweight galaxy starfield: deterministic twinkling stars, a slowly drifting
 * constellation and independently scheduled shooting stars. Decorative only.
 */
export function GalaxyStarfield({ seed, shooting = true, network = true }: { seed: number; shooting?: boolean; network?: boolean }) {
  const stars = useMemo(() => createStars(seed), [seed])
  const [shootingStars, setShootingStars] = useState<ShootingStar[]>([])
  const nextId = useRef(0)
  const networkRef = useStarNetwork(network, seed)

  const removeShootingStar = useCallback((id: number) => {
    setShootingStars((current) => current.filter((star) => star.id !== id))
  }, [])

  useEffect(() => {
    if (
      !shooting ||
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return

    let mounted = true
    const timers = new Set<number>()

    const schedule = (delay: number) => {
      const timer = window.setTimeout(() => {
        timers.delete(timer)
        if (!mounted) return

        nextId.current += 1
        const star = createShootingStar(nextId.current)
        setShootingStars((current) => [...current.slice(-2), star])
        schedule(6000 + Math.random() * 8000)
      }, delay)
      timers.add(timer)
    }

    schedule(2000 + Math.random() * 5000)

    return () => {
      mounted = false
      timers.forEach((timer) => window.clearTimeout(timer))
      timers.clear()
    }
  }, [shooting])

  return (
    <div className="galaxy-starfield" aria-hidden="true">
      <div className="galaxy-stars">
        {stars.map((star) => (
          <span key={star.id} className="galaxy-star" style={starStyle(star)} />
        ))}
      </div>
      {network && <canvas ref={networkRef} className="galaxy-network" />}
      {shooting && (
        <div className="galaxy-shooting-stars">
          {shootingStars.map((star) => (
            <span
              key={star.id}
              className="galaxy-shooting-star"
              style={shootingStyle(star)}
              onAnimationEnd={() => removeShootingStar(star.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
