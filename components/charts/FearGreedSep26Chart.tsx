'use client'

import { useEffect, useRef } from 'react'

const FG: Array<[string, number]> = [
  ['Jun 18',15],['Jun 19',14],['Jun 20',23],['Jun 21',23],['Jun 22',20],
  ['Jun 23',23],['Jun 24',17],['Jun 25',12],['Jun 26',13],['Jun 27',15],
  ['Jun 28',18],['Jun 29',12],['Jun 30',15],['Jul 1',11],['Jul 2',19],
  ['Jul 3',21],['Jul 4',22],['Jul 5',23],['Jul 6',24],['Jul 7',27],
  ['Jul 8',20],['Jul 9',22],['Jul 10',23],['Jul 11',26],['Jul 12',26],
  ['Jul 13',28],['Jul 14',22],['Jul 15',25],['Jul 16',25],['Jul 17',27],
  ['Jul 18',25],['Jul 19',28],['Jul 20',29],['Jul 21',25],['Jul 22',33],
  ['Jul 23',31],['Jul 24',28],['Jul 25',27],['Jul 26',26],['Jul 27',30],
  ['Jul 28',29],['Jul 29',29],['Jul 30',28],['Jul 31',25],['Aug 1',27],
  ['Aug 2',27],['Aug 3',28],['Aug 4',25],['Aug 5',27],['Aug 6',25],
  ['Aug 7',29],['Aug 8',30],['Aug 9',31],['Aug 10',30],['Aug 11',29],
  ['Aug 12',27],['Aug 13',29],['Aug 14',29],['Aug 15',34],['Aug 16',34],
  ['Aug 17',31],['Aug 18',41],['Aug 19',46],['Aug 20',62],['Aug 21',72],
  ['Aug 22',71],['Aug 23',66],['Aug 24',73],['Aug 25',74],['Aug 26',65],
  ['Aug 27',71],['Aug 28',73],['Aug 29',68],['Aug 30',69],['Aug 31',62],
  ['Sep 1',69],['Sep 2',63],['Sep 3',65],['Sep 4',74],['Sep 5',73],
  ['Sep 6',73],['Sep 7',71],['Sep 8',69],['Sep 9',66],['Sep 10',69],
  ['Sep 11',56],['Sep 12',63],['Sep 13',61],['Sep 14',57],['Sep 15',69],
]

function zoneColor(v: number) {
  return v <= 24 ? '#8b2020' : v <= 44 ? '#a0622a' : v <= 55 ? '#7a6e62' : '#2a6b3a'
}

function zoneLabel(v: number) {
  return v <= 24 ? 'Extreme Fear' : v <= 44 ? 'Fear' : v <= 55 ? 'Neutral' : 'Greed'
}

export default function FearGreedSep26Chart() {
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
            x: { grid: { display: false }, ticks: { ...TICK, font: { size: 9, family: 'Inter' }, maxRotation: 45, autoSkip: true, maxTicksLimit: 16 } },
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
        Crypto Fear &amp; Greed Index — Daily, June 18 to September 15, 2026
      </h3>
      <p style={{ fontSize: 11, color: '#7a7a7a', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 14 }}>
        Sentiment composite · 0 = Extreme Fear · 100 = Extreme Greed
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        {[
          { label: 'Period low', value: '11', color: '#8b2020', note: 'Jul 1 — Extreme Fear' },
          { label: 'Period high', value: '74', color: '#2a6b3a', note: 'Aug 25 & Sep 4' },
          { label: 'Sep 15 reading', value: '69', color: '#2a6b3a', note: 'Greed' },
          { label: 'Aug 19 to Aug 21', value: '46 → 72', color: '#a0622a', note: 'Two sessions' },
          { label: 'Days in Greed', value: '27', color: '#2a6b3a', note: 'Consecutive, from Aug 20' },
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
        <div style={{ position: 'relative', height: 280 }}>
          <canvas ref={canvasRef} />
        </div>
      </div>
      <p style={{ fontSize: 10, color: '#7a7a7a', marginTop: 6, textAlign: 'right' }}>
        Source: alternative.me · Raw daily API data, 90 observations
      </p>
    </div>
  )
}
