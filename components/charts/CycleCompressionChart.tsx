'use client'

import { useEffect, useRef } from 'react'
import { growthBetweenLows, bearDrawdowns } from './data/compressionData'
import type { CycleBar } from './data/compressionData'

// Research article "The Nine-Year Cycle" (Dec 2026), placeholder {{chart:cycle-compression}}.
// Left: annual growth between cycle lows. Right: depth of each bear market.

const BLUE = '#378ADD'
const GRAY = '#888780'

type ChartInstance = { destroy: () => void }

function useBarChart(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  bars: CycleBar[],
  color: string,
  title: string,
  min: number,
  max: number,
  fmtBar: (v: number) => string,
) {
  useEffect(() => {
    let destroyed = false
    let chart: ChartInstance | null = null

    async function init() {
      const { Chart, registerables } = await import('chart.js')
      // Registered here as well (unused by this chart) so the plugin exists before any chart on the
      // page is created; see NineYearCyclePriceChart.
      const annotationPlugin = (await import('chartjs-plugin-annotation')).default
      Chart.register(...registerables, annotationPlugin)
      if (destroyed || !canvasRef.current) return

      const TICK = { font: { size: 11, family: 'Inter' }, color: GRAY }
      const values = bars.map((b) => b.value)

      chart = new Chart(canvasRef.current, {
        type: 'bar',
        data: {
          labels: bars.map((b) => (b.assumed ? `${b.label}*` : b.label)),
          datasets: [
            {
              data: values,
              backgroundColor: bars.map((b) => (b.assumed ? `${color}99` : color)),
              borderColor: color,
              borderWidth: bars.map((b) => (b.assumed ? 1.5 : 0)),
              borderRadius: 1,
              maxBarThickness: 56,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 18, bottom: 4 } },
          scales: {
            x: { grid: { display: false }, ticks: { ...TICK, maxRotation: 0, autoSkip: false } },
            y: { min, max, grid: { color: 'rgba(0,0,0,0.06)' }, ticks: { ...TICK, callback: (v) => `${Math.round(Number(v))}%` } },
          },
          plugins: {
            legend: { display: false },
            title: { display: true, text: title, color: GRAY, font: { size: 12, weight: 600, family: 'Inter' }, padding: { bottom: 12 } },
            tooltip: { callbacks: { label: (item) => fmtBar(Number(item.raw)) } },
          },
        },
        plugins: [
          {
            id: 'valueLabels',
            afterDatasetsDraw(c) {
              const { ctx } = c
              ctx.save()
              ctx.font = '600 12px Inter, sans-serif'
              ctx.textAlign = 'center'
              c.getDatasetMeta(0).data.forEach((bar, i) => {
                const v = values[i]
                const { x, y } = bar.getProps(['x', 'y'], true) as { x: number; y: number }
                ctx.fillStyle = v < 0 ? GRAY : BLUE
                ctx.textBaseline = v < 0 ? 'top' : 'bottom'
                ctx.fillText(fmtBar(v), x, v < 0 ? y + 4 : y - 4)
              })
              ctx.restore()
            },
          },
        ],
      }) as unknown as ChartInstance
    }

    init()
    return () => {
      destroyed = true
      chart?.destroy()
    }
  }, [canvasRef, bars, color, title, min, max, fmtBar])
}

const fmtGrowth = (v: number) => `~${Math.round(v)}%`
const fmtDrawdown = (v: number) => `${Number.isInteger(v) ? v : v.toFixed(1)}%`

export default function CycleCompressionChart() {
  const growthRef = useRef<HTMLCanvasElement>(null)
  const drawdownRef = useRef<HTMLCanvasElement>(null)

  useBarChart(growthRef, growthBetweenLows, BLUE, 'Annual growth from one cycle low to the next', 0, 350, fmtGrowth)
  useBarChart(drawdownRef, bearDrawdowns, GRAY, 'Depth of each bear market, peak to low', -100, 0, fmtDrawdown)

  return (
    <div style={{ padding: '1.5rem 0 1rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
        <div style={{ position: 'relative', height: 320, flex: '1 1 300px' }}>
          <canvas ref={growthRef} />
        </div>
        <div style={{ position: 'relative', height: 320, flex: '1 1 300px' }}>
          <canvas ref={drawdownRef} />
        </div>
      </div>
      <p style={{ fontSize: 11, color: GRAY, marginTop: 10, lineHeight: 1.5 }}>
        Left: compound annual growth between consecutive intraday cycle lows ($2.10, ~$170, ~$3,200, $15,516, ~$40,800).
        Right: decline from each cycle peak to the following low, as in the December 2026 market report.
        *Treats the December 2026 low of $40,800 as the cycle bottom, by assumption.
      </p>
    </div>
  )
}
