'use client'

import { useEffect, useRef } from 'react'

const FG: Array<[string, number]> = [
  ['Apr 1',8],['Apr 2',12],['Apr 3',9],['Apr 4',11],['Apr 5',12],
  ['Apr 6',13],['Apr 7',11],['Apr 8',17],['Apr 9',14],['Apr 10',16],
  ['Apr 11',15],['Apr 12',16],['Apr 13',12],['Apr 14',21],['Apr 15',23],
  ['Apr 16',23],['Apr 17',21],['Apr 18',26],['Apr 19',27],['Apr 20',29],
  ['Apr 21',33],['Apr 22',32],['Apr 23',46],['Apr 24',39],['Apr 25',31],
  ['Apr 26',33],['Apr 27',47],['Apr 28',33],['Apr 29',26],['Apr 30',29],
  ['May 1',26],['May 2',39],['May 3',47],['May 4',40],['May 5',50],
  ['May 6',46],['May 7',47],['May 8',38],['May 9',38],['May 10',47],
  ['May 11',48],['May 12',49],['May 13',42],['May 14',34],['May 15',43],
  ['May 16',31],['May 17',27],['May 18',28],['May 19',25],['May 20',27],
  ['May 21',29],['May 22',28],['May 23',28],['May 24',25],['May 25',30],
  ['May 26',34],['May 27',25],['May 28',22],['May 29',23],['May 30',23],
  ['May 31',28],['Jun 1',29],['Jun 2',23],['Jun 3',11],['Jun 4',12],
  ['Jun 5',12],['Jun 6',12],['Jun 7',12],['Jun 8',8],['Jun 9',10],
  ['Jun 10',9],['Jun 11',12],['Jun 12',12],['Jun 13',13],['Jun 14',18],
  ['Jun 15',20],['Jun 16',23],['Jun 17',22],['Jun 18',15],['Jun 19',14],
  ['Jun 20',23],['Jun 21',23],['Jun 22',20],['Jun 23',23],['Jun 24',17],
  ['Jun 25',12],['Jun 26',13],['Jun 27',15],['Jun 28',18],['Jun 29',12],
  ['Jun 30',15],
]

function zoneColor(v: number) {
  return v <= 24 ? '#8b2020' : v <= 44 ? '#a0622a' : v <= 55 ? '#7a6e62' : '#2a6b3a'
}

function zoneLabel(v: number) {
  return v <= 24 ? 'Extreme Fear' : v <= 44 ? 'Fear' : v <= 55 ? 'Neutral' : 'Greed'
}

export default function FearGreedQ2Chart() {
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
            y: { min: 0, max: 60, grid: GRID, ticks: TICK },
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
        Crypto Fear &amp; Greed Index — Q2 2026 Daily
      </h3>
      <p style={{ fontSize: 11, color: '#7a7a7a', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 14 }}>
        Sentiment composite · 0 = Extreme Fear · 100 = Extreme Greed
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        {[
          { label: 'Q2 high', value: '50', color: '#7a6e62', note: 'May 5 — Neutral' },
          { label: 'Q2 low', value: '8', color: '#8b2020', note: 'Apr 1 & Jun 8' },
          { label: 'Jun 30 close', value: '15', color: '#8b2020', note: 'Extreme Fear' },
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
          { label: 'Greed (56–74)', c: '#2a6b3a' },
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
