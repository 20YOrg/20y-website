'use client'

import { useEffect, useRef } from 'react'

const CYCLES = ['2013–2015', '2017–2018', '2021–2022', '2025–2026']
const DEPTH = [85, 84, 77.5, 67.7]
const DAYS = [410, 363, 376, 425]
const INFO = ['$1,150 to ~$170', '$19,800 to ~$3,200', '$68,906 to $15,516', '$126,200 to ~$40,800']

export default function BtcDrawdownCyclesDec26Chart() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<unknown>(null)

  useEffect(() => {
    let destroyed = false

    async function init() {
      const { Chart, registerables } = await import('chart.js')
      Chart.register(...registerables)
      if (destroyed || !canvasRef.current) return
      if (chartRef.current) {
        ;(chartRef.current as { destroy: () => void }).destroy()
      }

      const TICK = { font: { size: 11, family: 'Inter' }, color: '#7a7a7a' }
      const GRID = { color: 'rgba(0,0,0,0.06)' }

      chartRef.current = new Chart(canvasRef.current, {
        type: 'bar',
        data: {
          labels: CYCLES,
          datasets: [
            {
              label: 'Decline from peak (%)',
              data: DEPTH,
              backgroundColor: [
                'rgba(160,98,42,0.45)',
                'rgba(160,98,42,0.45)',
                'rgba(160,98,42,0.45)',
                'rgba(160,98,42,0.9)',
              ],
              borderRadius: 1,
              yAxisID: 'y',
            },
            {
              label: 'Days from peak to low',
              type: 'line' as const,
              data: DAYS,
              borderColor: '#627eea',
              backgroundColor: '#627eea',
              borderWidth: 2,
              pointRadius: 5,
              tension: 0,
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
                  const v = ctx.parsed.y ?? 0
                  return ctx.datasetIndex === 0 ? `Decline: −${v}%` : `Duration: ${v} days`
                },
                afterBody: (items) => INFO[items[0].dataIndex],
              },
            },
          },
          scales: {
            x: { grid: { display: false }, ticks: TICK },
            y: {
              position: 'left',
              min: 0,
              max: 100,
              grid: GRID,
              ticks: { ...TICK, color: '#a0622a', callback: (v) => (Number(v) === 0 ? '0%' : `−${v}%`) },
            },
            y2: {
              position: 'right',
              min: 0,
              max: 500,
              grid: { drawOnChartArea: false },
              ticks: { ...TICK, color: '#627eea', callback: (v) => `${v}d` },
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
        Bitcoin Bear Market Declines, Peak to Trough
      </h3>
      <p style={{ fontSize: 11, color: '#7a7a7a', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 14 }}>
        Depth of decline and days from peak to low · Four major cycles
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        {[
          { label: 'Current decline', value: '−68%', color: '#8b2020', note: '$126.2K to ~$40.8K' },
          { label: 'Duration', value: '425 days', color: '#a0622a', note: 'Longest on record' },
          { label: 'Prior cycle avg depth', value: '−82%', color: '#1a1a1a', note: '2014, 2018, 2022' },
        ].map((s) => (
          <div key={s.label} style={{ border: '1px solid #e5e5e5', padding: '8px 14px', minWidth: 110 }}>
            <div style={{ fontSize: 10, color: '#7a7a7a', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, lineHeight: 1, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 10, color: '#7a7a7a', marginTop: 3 }}>{s.note}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 10, fontSize: 11, color: '#7a7a7a' }}>
        {[
          { label: 'Decline from peak (%)', c: '#a0622a' },
          { label: 'Days from peak to low', c: '#627eea' },
        ].map((l) => (
          <span key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 9, height: 9, borderRadius: 1, background: l.c, display: 'inline-block' }} />
            {l.label}
          </span>
        ))}
      </div>

      <div style={{ border: '1px solid #e5e5e5', padding: '16px 16px 10px' }}>
        <div style={{ position: 'relative', height: 280 }}>
          <canvas ref={canvasRef} />
        </div>
      </div>
      <p style={{ fontSize: 10, color: '#7a7a7a', marginTop: 6, textAlign: 'right' }}>
        Source: YCharts · Charlie Bilello · Barchart · Coinbase · 2025–26 low as of Dec 5, 2026
      </p>
    </div>
  )
}
