'use client'

import { useEffect, useRef } from 'react'

const FG: Array<[string, number]> = [
  ['Oct 1',74],['Oct 2',72],['Oct 3',67],['Oct 4',65],['Oct 5',70],
  ['Oct 6',73],['Oct 7',71],['Oct 8',64],['Oct 9',59],['Oct 10',64],
  ['Oct 11',61],['Oct 12',69],['Oct 13',57],['Oct 14',62],['Oct 15',53],
  ['Oct 16',63],['Oct 17',55],['Oct 18',53],['Oct 19',59],['Oct 20',55],
  ['Oct 21',63],['Oct 22',68],['Oct 23',50],['Oct 24',51],['Oct 25',54],
  ['Oct 26',50],['Oct 27',48],['Oct 28',51],['Oct 29',51],['Oct 30',30],
  ['Oct 31',30],['Nov 1',34],['Nov 2',37],['Nov 3',26],['Nov 4',34],
  ['Nov 5',50],['Nov 6',28],['Nov 7',25],['Nov 8',28],['Nov 9',29],
  ['Nov 10',32],['Nov 11',29],['Nov 12',28],['Nov 13',20],['Nov 14',13],
  ['Nov 15',10],['Nov 16',10],['Nov 17',12],['Nov 18',11],['Nov 19',10],
  ['Nov 20',12],['Nov 21',12],['Nov 22',11],['Nov 23',11],['Nov 24',11],
  ['Nov 25',13],['Nov 26',11],['Nov 27',12],['Nov 28',10],['Nov 29',11],
  ['Nov 30',19],['Dec 1',12],['Dec 2',12],['Dec 3',13],['Dec 4',6],
  ['Dec 5',9],['Dec 6',8],['Dec 7',6],['Dec 8',7],['Dec 9',5],
]

function zoneColor(v: number) {
  return v <= 24 ? '#8b2020' : v <= 44 ? '#a0622a' : v <= 55 ? '#7a6e62' : '#2a6b3a'
}

function zoneLabel(v: number) {
  return v <= 24 ? 'Extreme Fear' : v <= 44 ? 'Fear' : v <= 55 ? 'Neutral' : v <= 74 ? 'Greed' : 'Extreme Greed'
}

export default function FearGreedDec26Chart() {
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
          labels: FG.map((d) => d[0]),
          datasets: [{
            data: FG.map((d) => d[1]),
            backgroundColor: FG.map((d) => zoneColor(d[1])),
            borderRadius: 1,
          }],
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
                  return `${v} — ${zoneLabel(v)}`
                },
              },
            },
          },
          scales: {
            x: { grid: { display: false }, ticks: { ...TICK, font: { size: 9, family: 'Inter' }, maxRotation: 45, autoSkip: true, maxTicksLimit: 18 } },
            y: { min: 0, max: 80, grid: GRID, ticks: TICK },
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
        Crypto Fear &amp; Greed Index, Daily
      </h3>
      <p style={{ fontSize: 11, color: '#7a7a7a', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 14 }}>
        October 1 to December 9, 2026 · 0 = Extreme Fear · 100 = Extreme Greed
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        {[
          { label: 'Q4 high', value: '74', color: '#2a6b3a', note: 'Oct 1' },
          { label: 'Q4 low', value: '5', color: '#8b2020', note: 'Dec 9 · ties record' },
          { label: 'Latest', value: '5', color: '#8b2020', note: 'Dec 9 · Extreme Fear' },
          { label: 'Days in Extreme Fear', value: '27', color: '#8b2020', note: 'Since Nov 13' },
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
          { label: 'Extreme Fear (0–24)', c: '#8b2020' },
          { label: 'Fear (25–44)', c: '#a0622a' },
          { label: 'Neutral (45–55)', c: '#7a6e62' },
          { label: 'Greed (56+)', c: '#2a6b3a' },
        ].map((l) => (
          <span key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 9, height: 9, borderRadius: 1, background: l.c, display: 'inline-block' }} />
            {l.label}
          </span>
        ))}
      </div>

      <div style={{ border: '1px solid #e5e5e5', padding: '16px 16px 10px' }}>
        <div style={{ position: 'relative', height: 260 }}>
          <canvas ref={canvasRef} />
        </div>
      </div>
      <p style={{ fontSize: 10, color: '#7a7a7a', marginTop: 6, textAlign: 'right' }}>
        Source: alternative.me · Raw API data
      </p>
    </div>
  )
}
