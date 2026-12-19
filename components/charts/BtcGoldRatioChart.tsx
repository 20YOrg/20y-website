'use client'

import { useEffect, useRef } from 'react'
import { btcInGold, PEAK_2017_OZ } from './data/btcGoldData'
import { NINE_YEAR_SPLIT_X, WINDOW_END_X } from './data/nineYearCycleData'

// Research article "The Nine-Year Cycle" (Dec 2026), placeholder {{chart:btc-gold-ratio}}.
// Ounces of gold one bitcoin buys, log scale.

const BLUE = '#378ADD'
const GRAY = '#888780'

const fmtOz = (v: number) =>
  v >= 1 ? `${v.toFixed(1)} oz` : `${v.toLocaleString('en-US', { maximumSignificantDigits: 2 })} oz`

export default function BtcGoldRatioChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<unknown>(null)

  useEffect(() => {
    let destroyed = false

    async function init() {
      const { Chart, registerables } = await import('chart.js')
      const annotationPlugin = (await import('chartjs-plugin-annotation')).default
      // The annotation plugin must be registered globally (it registers its element types on
      // registration). CycleCompressionChart registers it too, so it is in place before any chart
      // on the Nine-Year Cycle page is created: charts created before registration lack its state.
      Chart.register(...registerables, annotationPlugin)
      if (destroyed || !canvasRef.current) return
      if (chartRef.current) {
        ;(chartRef.current as { destroy: () => void }).destroy()
      }

      const TICK = { font: { size: 11, family: 'Inter' }, color: GRAY }
      const last = btcInGold[btcInGold.length - 1]
      const high = btcInGold.reduce((a, b) => (b.y > a.y ? b : a))

      chartRef.current = new Chart(canvasRef.current, {
        type: 'line',
        data: {
          datasets: [
            {
              label: 'Ounces of gold per bitcoin',
              data: btcInGold,
              borderColor: BLUE,
              borderWidth: 1.5,
              pointRadius: 0,
              pointHoverRadius: 3,
              tension: 0,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'nearest', intersect: false, axis: 'x' },
          scales: {
            x: {
              type: 'linear',
              min: 2010.5,
              max: 2027.1,
              grid: { display: false },
              ticks: { ...TICK, stepSize: 1, maxRotation: 0, autoSkipPadding: 6, callback: (v) => String(Math.floor(Number(v))) },
            },
            y: {
              type: 'logarithmic',
              min: 0.00005,
              max: 100,
              grid: { color: 'rgba(0,0,0,0.06)' },
              ticks: {
                ...TICK,
                callback: (v) => ([0.0001, 0.001, 0.01, 0.1, 1, 10, 100].includes(Number(v)) ? `${Number(v)} oz` : ''),
              },
            },
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                title: (items) => (items[0]?.raw as { date?: string } | undefined)?.date ?? '',
                label: (item) => fmtOz(item.parsed.y ?? 0),
              },
            },
            annotation: {
              annotations: {
                window1: {
                  type: 'box',
                  xMin: 2010.5,
                  xMax: NINE_YEAR_SPLIT_X,
                  backgroundColor: 'rgba(55,138,221,0.05)',
                  borderWidth: 0,
                  label: {
                    display: true,
                    content: 'First window',
                    position: { x: 'start', y: 'start' },
                    color: BLUE,
                    font: { size: 12, weight: 600, family: 'Inter' },
                  },
                },
                window2: {
                  type: 'box',
                  xMin: NINE_YEAR_SPLIT_X,
                  xMax: WINDOW_END_X,
                  backgroundColor: 'rgba(136,135,128,0.07)',
                  borderWidth: 0,
                  label: {
                    display: true,
                    content: 'Second window: 2018 to 2026',
                    position: { x: 'start', y: 'start' },
                    color: GRAY,
                    font: { size: 12, weight: 600, family: 'Inter' },
                  },
                },
                split: {
                  type: 'line',
                  xMin: NINE_YEAR_SPLIT_X,
                  xMax: NINE_YEAR_SPLIT_X,
                  borderColor: GRAY,
                  borderWidth: 1,
                  borderDash: [4, 4],
                },
                peak2017: {
                  type: 'line',
                  yMin: PEAK_2017_OZ,
                  yMax: PEAK_2017_OZ,
                  xMin: 2017.9589,
                  xMax: WINDOW_END_X,
                  borderColor: GRAY,
                  borderWidth: 1,
                  borderDash: [2, 3],
                  label: {
                    display: true,
                    content: `Dec 2017 peak: ${PEAK_2017_OZ} oz`,
                    position: 'start',
                    yAdjust: -10,
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    color: GRAY,
                    font: { size: 11, family: 'Inter' },
                  },
                },
                highLabel: {
                  type: 'label',
                  xValue: high.x,
                  yValue: high.y,
                  yAdjust: -14,
                  content: `Dec 2024: ${high.y.toFixed(1)} oz`,
                  color: BLUE,
                  font: { size: 11, weight: 600, family: 'Inter' },
                },
                lastPoint: {
                  type: 'point',
                  xValue: last.x,
                  yValue: last.y,
                  radius: 4,
                  backgroundColor: BLUE,
                  borderColor: BLUE,
                },
                lastLabel: {
                  type: 'label',
                  xValue: last.x,
                  yValue: last.y,
                  yAdjust: 18,
                  xAdjust: -48,
                  content: `Dec 2026: ${last.y.toFixed(1)} oz`,
                  color: BLUE,
                  font: { size: 11, weight: 600, family: 'Inter' },
                },
              },
            },
          },
        },
      })
    }

    init()
    return () => {
      destroyed = true
      if (chartRef.current) {
        ;(chartRef.current as { destroy: () => void }).destroy()
        chartRef.current = null
      }
    }
  }, [])

  return (
    <div style={{ padding: '1.5rem 0 1rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 16, fontSize: 12, color: GRAY }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 10, height: 3, background: BLUE, display: 'inline-block' }} />
          Troy ounces of gold per BTC (log scale)
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 10, height: 0, borderTop: `2px dotted ${GRAY}`, display: 'inline-block' }} />
          Level at the December 2017 peak
        </span>
      </div>
      <div style={{ position: 'relative', width: '100%', height: 420 }}>
        <canvas ref={canvasRef} />
      </div>
      <p style={{ fontSize: 11, color: GRAY, marginTop: 10, lineHeight: 1.5 }}>
        Bitcoin weekly closes divided by the World Bank monthly average gold price (via github.com/datasets/gold-prices).
        December 2026 uses spot gold of $3,676.28 on 17 Dec 2026.
      </p>
    </div>
  )
}
