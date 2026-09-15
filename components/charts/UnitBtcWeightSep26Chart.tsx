'use client'

import { useEffect, useRef } from 'react'

export default function UnitBtcWeightSep26Chart() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<unknown>(null)

  useEffect(() => {
    let destroyed = false

    async function init() {
      const { Chart, registerables } = await import('chart.js')
      Chart.register(...registerables)
      if (destroyed || !canvasRef.current) return
      if (chartRef.current) {
        ;(chartRef.current as InstanceType<typeof Chart>).destroy()
      }

      const TICK = { font: { size: 11, family: 'Inter' }, color: '#7a7a7a' }
      const GRID = { color: 'rgba(0,0,0,0.06)' }

      chartRef.current = new Chart(canvasRef.current, {
        type: 'bar',
        data: {
          labels: ['June', 'July', 'August', 'September'],
          datasets: [
            {
              label: 'Change (pp)',
              data: [null, -3.57, -0.04, -0.60],
              backgroundColor: 'rgba(160,98,42,0.80)',
              borderRadius: 3,
              yAxisID: 'y',
            },
            {
              label: 'Bitcoin UNIT weight (%)',
              data: [74.09, 70.52, 70.48, 69.88],
              type: 'line',
              borderColor: '#627eea',
              backgroundColor: 'rgba(98,126,234,0.08)',
              borderWidth: 2,
              pointRadius: 4,
              pointBackgroundColor: '#627eea',
              fill: true,
              tension: 0.25,
              yAxisID: 'y2',
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: (ctx) => {
                  const v = ctx.parsed.y
                  if (v === null) return ''
                  return ctx.datasetIndex === 0
                    ? `Change: ${v.toFixed(2)} pp`
                    : `Weight: ${v.toFixed(2)}%`
                },
              },
            },
          },
          scales: {
            x: { grid: { display: false }, ticks: TICK },
            y: {
              position: 'left',
              grid: GRID,
              min: -4,
              max: 1,
              ticks: { ...TICK, color: '#a0622a', callback: (v) => v + ' pp' },
            },
            y2: {
              position: 'right',
              grid: { drawOnChartArea: false },
              min: 66,
              max: 76,
              ticks: { ...TICK, color: '#627eea', callback: (v) => v + '%' },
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
    <div style={{ margin: '32px 0' }}>
      <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 400, color: '#1a1a1a', marginBottom: 4 }}>
        UNIT Index — Bitcoin Weight Through the Reversal
      </h3>
      <p style={{ fontSize: 11, color: '#7a7a7a', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 14 }}>
        Bitcoin&apos;s share of the non-stablecoin, non-wrapped asset base · Monthly
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        {[
          { label: 'June', value: '74.09%', color: '#1a1a1a' },
          { label: 'July', value: '70.52%', color: '#1a1a1a' },
          { label: 'August', value: '70.48%', color: '#1a1a1a' },
          { label: 'September', value: '69.88%', color: '#1a1a1a' },
          { label: 'Decline before August', value: '85%', color: '#a0622a', note: 'of the total drift' },
        ].map((s) => (
          <div key={s.label} style={{ border: '1px solid #e5e5e5', padding: '8px 14px', minWidth: 110 }}>
            <div style={{ fontSize: 10, color: '#7a7a7a', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, lineHeight: 1, color: s.color }}>{s.value}</div>
            {s.note && <div style={{ fontSize: 10, color: '#7a7a7a', marginTop: 3 }}>{s.note}</div>}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 10, fontSize: 11, color: '#7a7a7a' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 9, height: 9, borderRadius: 1, background: '#a0622a', display: 'inline-block' }} />
          Month-over-month change (percentage points)
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 9, height: 9, borderRadius: 1, background: '#627eea', display: 'inline-block' }} />
          Bitcoin UNIT weight (%)
        </span>
      </div>

      <div style={{ border: '1px solid #e5e5e5', padding: '16px 16px 10px' }}>
        <div style={{ position: 'relative', height: 280 }}>
          <canvas ref={canvasRef} />
        </div>
      </div>
      <p style={{ fontSize: 10, color: '#7a7a7a', marginTop: 6, textAlign: 'right' }}>
        Source: unitindex.org · Index maintained by 2ØY Capital
      </p>
      <p style={{ fontSize: 11, color: '#7a7a7a', lineHeight: 1.55, marginTop: 10, paddingLeft: 10, borderLeft: '2px solid #e5e5e5' }}>
        Bitcoin&apos;s weight fell 4.21 percentage points between June and September. Of that, 3.57 points arrived
        between June and July, before the mid-August move. The weight was roughly unchanged across the rally itself.
      </p>
    </div>
  )
}
