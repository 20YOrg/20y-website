'use client'

import { useEffect, useRef } from 'react'

export default function Hip3RwaOiSep26Chart() {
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
          labels: ['Jan', 'Mar', 'Apr 6', 'May 18', 'Jun', 'Jul 13', 'Sep'],
          datasets: [{
            data: [0.79, 1.43, 2.30, 2.60, 3.20, 3.60, 4.00],
            backgroundColor: 'rgba(160,98,42,0.80)',
            borderRadius: 3,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: (ctx) => `$${(ctx.parsed.y ?? 0).toFixed(2)}B open interest`,
              },
            },
          },
          scales: {
            x: { grid: { display: false }, ticks: TICK },
            y: {
              min: 0,
              max: 4.5,
              grid: GRID,
              ticks: { ...TICK, callback: (v) => '$' + Number(v).toFixed(1) + 'B' },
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
        Hyperliquid HIP-3 — Real-World-Asset Open Interest, 2026
      </h3>
      <p style={{ fontSize: 11, color: '#7a7a7a', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 14 }}>
        Builder-deployed perpetual markets in equities, commodities, indices and forex
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        {[
          { label: 'January 2026', value: '$790M', color: '#1a1a1a' },
          { label: 'July 13 record', value: '$3.6B', color: '#2a6b3a', note: 'Of $11.07B platform OI' },
          { label: 'September', value: '~$4B', color: '#2a6b3a', note: 'Of ~$10B platform OI' },
          { label: 'Growth Jan to Sep', value: '5.1x', color: '#a0622a' },
          { label: 'Share of perp volume', value: '2% → ~50%', color: '#a0622a', note: 'Jan to Jul 2026' },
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
          HIP-3 real-world-asset open interest
        </span>
      </div>

      <div style={{ border: '1px solid #e5e5e5', padding: '16px 16px 10px' }}>
        <div style={{ position: 'relative', height: 280 }}>
          <canvas ref={canvasRef} />
        </div>
      </div>
      <p style={{ fontSize: 10, color: '#7a7a7a', marginTop: 6, textAlign: 'right' }}>
        Source: DefiLlama · Grayscale Research · The Block
      </p>
      <p style={{ fontSize: 11, color: '#7a7a7a', lineHeight: 1.55, marginTop: 10, paddingLeft: 10, borderLeft: '2px solid #e5e5e5' }}>
        Observations are reported record and snapshot readings on the dates shown, not uniform month-end values;
        spacing on the horizontal axis is by observation, not by calendar interval. These are cash-settled
        derivatives conferring no ownership of the underlying.
      </p>
    </div>
  )
}
