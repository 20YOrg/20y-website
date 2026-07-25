interface Vortex {
  x: number
  y: number
  strength: number
}

const WIDTH = 500
const HEIGHT = 420
const LINE_COUNT = 42

const VORTICES: Vortex[] = [
  { x: WIDTH * 0.3, y: HEIGHT * 0.3, strength: 1 },
  { x: WIDTH * 0.72, y: HEIGHT * 0.2, strength: -0.85 },
  { x: WIDTH * 0.6, y: HEIGHT * 0.74, strength: 1.2 },
  { x: WIDTH * 0.14, y: HEIGHT * 0.8, strength: -0.65 },
]

// Traces a streamline through the vortex field (uniform flow + point vortices),
// producing the fluid contour-swirl look, entirely procedural — no image asset.
// Real (non-normalized) Euler integration with a speed cap: normalizing each
// step to a fixed length turns the vortex terms into a permanent circular
// orbit near the core (false capture), since it discards the uniform flow's
// relative contribution once close. Capping instead of normalizing lets the
// uniform flow keep carrying the line through and out the far side. The
// baseline flow (5) must clearly dominate the vortex terms at the start
// point (x=-10, away from every vortex) or the line gets flung out the left
// edge in its first few steps instead of crossing the panel.
function traceStreamline(startX: number, startY: number): [number, number][] {
  let x = startX
  let y = startY
  const pts: [number, number][] = [[x, y]]
  const dt = 0.6
  const baseline = 5
  const maxSpeed = 14
  for (let i = 0; i < 1400; i++) {
    let vx = baseline
    let vy = 0
    for (const v of VORTICES) {
      const dx = x - v.x
      const dy = y - v.y
      const distSq = dx * dx + dy * dy + 600
      vx += ((v.strength * -dy) / distSq) * 1800
      vy += ((v.strength * dx) / distSq) * 1800
    }
    const speed = Math.hypot(vx, vy)
    if (speed > maxSpeed) {
      vx = (vx / speed) * maxSpeed
      vy = (vy / speed) * maxSpeed
    }
    x += vx * dt
    y += vy * dt
    if (x < -60 || x > WIDTH + 60 || y < -60 || y > HEIGHT + 60) break
    pts.push([x, y])
  }
  return pts
}

function toPath(pts: [number, number][]): string {
  return pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
}

const PATHS = Array.from({ length: LINE_COUNT }, (_, i) => {
  const startY = ((i + 0.5) / LINE_COUNT) * HEIGHT
  return toPath(traceStreamline(-10, startY))
})

export default function SwirlTexture() {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      style={{ width: '100%', height: '100%', display: 'block' }}
      xmlns="http://www.w3.org/2000/svg"
    >
      {PATHS.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="rgba(26,26,26,0.28)" strokeWidth={1.2} />
      ))}
    </svg>
  )
}
