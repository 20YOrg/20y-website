'use client'

import { useEffect, useRef } from 'react'

export default function RwaGrowthQ2Chart() {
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
          labels: ['Q1 2025','Q2 2025','Q3 2025','Q4 2025','Q1 2026','Q2 2026'],
          datasets: [
            {
              label: 'Tokenized RWA value (USD bn)',
              data: [5.5, 8.5, 13, 18.2, 19.3, 31],
              backgroundColor: 'rgba(160,98,42,0.80)',
              borderRadius: 3,
              yAxisID: 'y',
            },
            {
              label: 'Tokenized treasuries AUM (USD bn)',
              data: [3.5, 5, 7, 9, 12.9, 15.5],
              type: 'line',
              borderColor: '#627eea',
              backgroundColor: 'rgba(98,126,234,0.08)',
              borderWidth: 2,
              pointRadius: 4,
              pointBackgroundColor: '#627eea',
              fill: true,
              tension: 0.35,
              yAxisID: 'y',
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { grid: { display: false }, ticks: TICK },
            y: {
              position: 'left',
              grid: GRID,
              ticks: { ...TICK, color: '#a0622a', callback: (v) => '$' + v + 'B' },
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
        Tokenized Real-World Assets — Growth of the On-Chain Settlement Layer
      </h3>
      <p style={{ fontSize: 11, color: '#7a7a7a', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 14 }}>
        Q1 2025 – Q2 2026 · Quarterly
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        {[
          { label: 'RWA value (Q2 2026)', value: '$31B+', green: true },
          { label: 'Tokenized treasuries', value: '$15B+', green: false },
          { label: 'Growth vs Q1 2025', value: '~5.6×', green: true },
          { label: 'RWA collateral in DeFi', value: '$7.4B', green: false },
        ].map((s) => (
          <div key={s.label} style={{ border: '1px solid #e5e5e5', padding: '8px 14px', minWidth: 110 }}>
            <div style={{ fontSize: 10, color: '#7a7a7a', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, lineHeight: 1, color: s.green ? '#2a6b3a' : '#1a1a1a' }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 10, fontSize: 11, color: '#7a7a7a' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 9, height: 9, borderRadius: 1, background: '#a0622a', display: 'inline-block' }} />
          Tokenized RWA value (USD bn)
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 9, height: 9, borderRadius: 1, background: '#627eea', display: 'inline-block' }} />
          Tokenized treasuries AUM (USD bn)
        </span>
      </div>

      <div style={{ border: '1px solid #e5e5e5', padding: '16px 16px 10px' }}>
        <div style={{ position: 'relative', height: 280 }}>
          <canvas ref={canvasRef} />
        </div>
      </div>
      <p style={{ fontSize: 10, color: '#7a7a7a', marginTop: 6, textAlign: 'right' }}>
        Source: RWA.xyz · DefiLlama · Approximate quarter-end snapshots
      </p>
    </div>
  )
}
