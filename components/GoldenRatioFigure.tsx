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
      <text
        x={VIEW_W / 2}
        y={VIEW_H - 22}
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        letterSpacing="0.12em"
        fill="#8a8a8a"
      >
        φ = 1.6180339887…
      </text>
    </svg>
  )
}
