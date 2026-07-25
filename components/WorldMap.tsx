import DottedMap from 'dotted-map'

interface Marker {
  lat: number
  lng: number
}

// Founder's story: born in northern Spain, educated/traded from Florida (Miami
// Bitcoin Conference, Coinbase), built his career in Shanghai — also roughly
// tracks the fund's investor base across 3 continents.
const MARKERS: Marker[] = [
  { lat: 43.3, lng: -4.0 },
  { lat: 29.65, lng: -82.32 },
  { lat: 31.23, lng: 121.47 },
]

let cachedSvg: string | null = null

function buildSvg() {
  if (cachedSvg) return cachedSvg

  const landMap = new DottedMap({ height: 60, grid: 'diagonal' })
  const landSvg = landMap.getSVG({
    radius: 0.25,
    color: '#c4c4c4',
    shape: 'circle',
    backgroundColor: 'transparent',
  })

  const pinMap = new DottedMap({ height: 60, grid: 'diagonal' })
  MARKERS.forEach((marker, i) =>
    pinMap.addPin({ ...marker, data: { id: i }, svgOptions: { color: 'transparent', radius: 0 } })
  )
  const pins = pinMap.getPoints().filter((p) => p.data)

  const style = `<style>
    .pulse-ring {
      transform-box: fill-box;
      transform-origin: center;
      animation: worldMapPulse 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
    @keyframes worldMapPulse {
      0% { transform: scale(1); opacity: 0.9; }
      70%, 100% { transform: scale(4.5); opacity: 0; }
    }
  </style>`

  const markers = pins
    .map(
      (p) =>
        `<circle class="pulse-ring" cx="${p.x}" cy="${p.y}" r="0.6" fill="none" stroke="#dc2626" stroke-width="0.35" />` +
        `<circle cx="${p.x}" cy="${p.y}" r="0.6" fill="#dc2626" />`
    )
    .join('')

  cachedSvg = landSvg.replace('</svg>', `${style}${markers}</svg>`)
  return cachedSvg
}

export default function WorldMap() {
  return (
    <div
      style={{ width: '100%', maxWidth: 720, margin: '0 auto' }}
      dangerouslySetInnerHTML={{ __html: buildSvg() }}
    />
  )
}
