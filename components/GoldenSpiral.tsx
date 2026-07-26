// Golden-rectangle construction (Fibonacci 377 × 233) drawn as faint
// blueprint line art. Rendered behind the hero headline at very low
// contrast — legible as φ only on a second look.
const CONSTRUCTION_LINES = [
  { x1: 233, y1: 0, x2: 233, y2: 233 },
  { x1: 233, y1: 144, x2: 377, y2: 144 },
  { x1: 288, y1: 144, x2: 288, y2: 233 },
  { x1: 233, y1: 178, x2: 288, y2: 178 },
  { x1: 267, y1: 144, x2: 267, y2: 178 },
]

const SPIRAL_PATH =
  'M 0,233 A 233,233 0 0 1 233,0 A 144,144 0 0 1 377,144 A 89,89 0 0 1 288,233 A 55,55 0 0 1 233,178 A 34,34 0 0 1 267,144'

export default function GoldenSpiral() {
  return (
    <svg
      viewBox="0 0 377 233"
      aria-hidden="true"
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <rect x="0" y="0" width="377" height="233" fill="none" stroke="rgba(26,26,26,0.05)" strokeWidth="0.75" />
      {CONSTRUCTION_LINES.map((l, i) => (
        <line key={i} {...l} stroke="rgba(26,26,26,0.05)" strokeWidth="0.75" />
      ))}
      <path d={SPIRAL_PATH} fill="none" stroke="rgba(28,74,96,0.1)" strokeWidth="1" />
    </svg>
  )
}
