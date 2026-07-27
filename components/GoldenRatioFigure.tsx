// Golden-rectangle construction (Fibonacci 377 × 233) as a legible
// "thesis figure" — the decorative counterpart to the whisper-quiet
// GoldenSpiral used behind the hero. This one is meant to be seen.
const RECT_W = 377
const RECT_H = 233

const CONSTRUCTION_LINES = [
  { x1: 233, y1: 0, x2: 233, y2: 233 },
  { x1: 233, y1: 144, x2: 377, y2: 144 },
  { x1: 288, y1: 144, x2: 288, y2: 233 },
  { x1: 233, y1: 178, x2: 288, y2: 178 },
  { x1: 267, y1: 144, x2: 267, y2: 178 },
]

const SPIRAL_PATH =
  'M 0,233 A 233,233 0 0 1 233,0 A 144,144 0 0 1 377,144 A 89,89 0 0 1 288,233 A 55,55 0 0 1 233,178 A 34,34 0 0 1 267,144'

const VIEW_W = 560
const VIEW_H = 320
const OFFSET_X = (VIEW_W - RECT_W) / 2
const OFFSET_Y = (VIEW_H - RECT_H) / 2 - 14

export default function GoldenRatioFigure() {
  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      aria-hidden="true"
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <g transform={`translate(${OFFSET_X}, ${OFFSET_Y})`}>
        <rect x={0} y={0} width={RECT_W} height={RECT_H} fill="none" stroke="rgba(26,26,26,0.16)" strokeWidth="1" />
        {CONSTRUCTION_LINES.map((l, i) => (
          <line key={i} {...l} stroke="rgba(26,26,26,0.16)" strokeWidth="1" />
        ))}
        <path d={SPIRAL_PATH} fill="none" stroke="#1C4A60" strokeWidth="1.6" />
        <text x={112} y={122} fontFamily="var(--font-mono)" fontSize="12" fill="#8a8a8a">1</text>
        <text x={292} y={68} fontFamily="var(--font-mono)" fontSize="12" fill="#8a8a8a">1/φ</text>
        <text x={296} y={200} fontFamily="var(--font-mono)" fontSize="11" fill="#8a8a8a">1/φ²</text>
      </g>
      {/* (a + b) / a = a / b = φ — the defining relation, not the decimal.
          Same approach as before: one local coordinate system (numerator
          baseline at y=0, bar at y=8, denominator baseline at y=20, "="
          signs and the final φ vertically centered on the bar at y=11),
          translated into place as a single unit. */}
      <g transform="translate(236, 289)">
        {/* Fraction 1: (a + b) / a */}
        <text x={16} y={0} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="#8a8a8a">
          a + b
        </text>
        <line x1={0} y1={8} x2={32} y2={8} stroke="#8a8a8a" strokeWidth="0.75" />
        <text x={16} y={20} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="#8a8a8a">
          a
        </text>

        <text x={42} y={11} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fill="#8a8a8a">
          =
        </text>

        {/* Fraction 2: a / b */}
        <text x={55} y={0} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="#8a8a8a">
          a
        </text>
        <line x1={50} y1={8} x2={60} y2={8} stroke="#8a8a8a" strokeWidth="0.75" />
        <text x={55} y={20} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="#8a8a8a">
          b
        </text>

        <text x={70} y={11} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fill="#8a8a8a">
          =
        </text>

        <text x={82} y={11} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="13" fill="#8a8a8a">
          φ
        </text>
      </g>
    </svg>
  )
}
