'use client'

import { useEffect, useRef } from 'react'
import { btcPriceUsd, cycleMarkers, NINE_YEAR_SPLIT_X, WINDOW_END_X } from './data/nineYearCycleData'

// Research article "The Nine-Year Cycle" (Dec 2026), placeholder {{chart:nine-year-cycle-price}}.
// Bitcoin in USD on a log scale, split at 3 Jan 2018 (genesis + 9 years).

const BLUE = '#378ADD'
const GRAY = '#888780'

const fmtUsd = (v: number) =>
  v >= 100
    ? `$${Math.round(v).toLocaleString('en-US')}`
    : `$${v.toLocaleString('en-US', { maximumSignificantDigits: 3 })}`

export default function NineYearCyclePriceChart() {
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

      const markerLabels = Object.fromEntries(
        cycleMarkers.map((m, i) => [
          `marker${i}`,
          {
            type: 'label' as const,
            xValue: m.x,
            yValue: m.y,
            content: m.label,
            color: m.kind === 'top' ? BLUE : GRAY,
            font: { size: 11, weight: 600, family: 'Inter' },
            yAdjust: m.kind === 'top' ? -14 : 14,
            xAdjust: i === cycleMarkers.length - 1 ? -22 : 0,
          },
        ]),
      )

      chartRef.current = new Chart(canvasRef.current, {
        type: 'line',
        data: {
          datasets: [
            {
              label: 'Bitcoin price (USD, weekly close)',
              data: btcPriceUsd,
              borderColor: BLUE,
              borderWidth: 1.5,
              pointRadius: 0,
              pointHoverRadius: 3,
              tension: 0,
            },
            {
              label: 'Cycle tops and bottoms (intraday)',
              data: cycleMarkers.map((m) => ({ x: m.x, y: m.y, date: m.kind === 'top' ? 'Cycle top (intraday)' : 'Cycle low (intraday)' })),
              showLine: false,
              pointRadius: 4,
              pointHoverRadius: 5,
              pointBackgroundColor: cycleMarkers.map((m) => (m.kind === 'top' ? BLUE : '#ffffff')),
              pointBorderColor: cycleMarkers.map((m) => (m.kind === 'top' ? BLUE : GRAY)),
              pointBorderWidth: 1.5,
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
              min: 2009,
              max: 2027.1,
              grid: { display: false },
              ticks: { ...TICK, stepSize: 1, maxRotation: 0, autoSkipPadding: 6, callback: (v) => String(Math.floor(Number(v))) },
            },
            y: {
              type: 'logarithmic',
              min: 0.01,
              max: 1000000,
              grid: { color: 'rgba(0,0,0,0.06)' },
              ticks: {
                ...TICK,
                callback: (v) => ([0.01, 0.1, 1, 10, 100, 1000, 10000, 100000, 1000000].includes(Number(v)) ? fmtUsd(Number(v)) : ''),
              },
            },
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                title: (items) => (items[0]?.raw as { date?: string } | undefined)?.date ?? '',
                label: (item) => fmtUsd(item.parsed.y ?? 0),
              },
            },
            annotation: {
              annotations: {
                window1: {
                  type: 'box',
                  xMin: 2009,
                  xMax: NINE_YEAR_SPLIT_X,
                  backgroundColor: 'rgba(55,138,221,0.05)',
                  borderWidth: 0,
                  label: {
                    display: true,
                    content: 'First window: 2009 to 2017',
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
                    position: { x: 'end', y: 'end' },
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
                  label: {
                    display: true,
                    content: '9 years after genesis (3 Jan 2018)',
                    position: 'end',
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    color: GRAY,
                    font: { size: 11, family: 'Inter' },
                  },
                },
                ...markerLabels,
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
          BTC price (log scale, USD, weekly close)
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: BLUE, display: 'inline-block' }} />
          Cycle tops
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', border: `1.5px solid ${GRAY}`, display: 'inline-block' }} />
          Cycle bottoms
        </span>
      </div>
      <div style={{ position: 'relative', width: '100%', height: 440 }}>
        <canvas ref={canvasRef} />
      </div>
      <p style={{ fontSize: 11, color: GRAY, marginTop: 10, lineHeight: 1.5 }}>
        No market price exists before July 2010. Line: weekly closes from the Coin Metrics reference rate to May 2026, then
        month-end closes (StatMuse, CoinGlass) and daily closes on 5 and 17 Dec 2026. Markers: intraday cycle extremes.
        *The December 2026 low of $40,800 is treated as the cycle bottom by assumption.
      </p>
    </div>
  )
}
