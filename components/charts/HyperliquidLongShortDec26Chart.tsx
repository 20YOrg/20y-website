'use client'

import { useEffect, useRef } from 'react'

// [label, accounts holding a BTC position, long/short trader ratio]
const HL: Array<[string, number, number]> = [
  ['Oct 1',5084,1.8788],['Oct 2',5109,1.8751],['Oct 3',5129,1.9393],['Oct 4',5145,1.925],
  ['Oct 5',5110,1.8676],['Oct 6',5168,1.8969],['Oct 7',5185,1.8552],['Oct 8',5251,1.9717],
  ['Oct 9',5244,2.1743],['Oct 10',5212,2.1435],['Oct 11',5197,2.1554],['Oct 12',5149,2.1628],
  ['Oct 13',5115,2.1304],['Oct 14',5121,2.0943],['Oct 15',5171,2.153],['Oct 16',5125,1.7808],
  ['Oct 17',5108,1.7852],['Oct 18',5106,1.4431],['Oct 19',5096,1.7726],['Oct 20',5117,2.105],
  ['Oct 21',5106,1.8101],['Oct 22',5097,2.1816],['Oct 23',5177,2.2215],['Oct 24',5158,1.3329],
  ['Oct 25',5145,1.327],['Oct 26',5167,1.3275],['Oct 27',5169,1.3528],['Oct 28',5119,1.3131],
  ['Oct 29',5033,1.7853],['Oct 30',4824,1.2616],['Oct 31',4729,1.2573],['Nov 1',4777,1.3088],
  ['Nov 2',4801,1.3149],['Nov 3',4775,1.3112],['Nov 4',4817,1.3406],['Nov 5',4629,1.2871],
  ['Nov 6',4935,1.9012],['Nov 7',5066,1.4089],['Nov 8',5062,1.3721],['Nov 9',4973,1.3435],
  ['Nov 10',5022,1.4017],['Nov 11',4993,1.3901],['Nov 12',4988,1.4155],['Nov 13',4979,1.4312],
  ['Nov 14',5000,1.4474],['Nov 15',4837,1.4089],['Nov 16',4860,1.4422],['Nov 17',4878,1.4574],
  ['Nov 18',4894,1.483],['Nov 19',4915,1.5013],['Nov 20',4913,1.4763],['Nov 21',4721,1.4423],
  ['Nov 22',4564,1.3945],['Nov 23',4585,1.3695],['Nov 24',4497,1.3806],['Nov 25',4556,1.3766],
  ['Nov 26',4508,1.3345],['Nov 27',4523,1.3668],['Nov 28',4501,1.3689],['Nov 29',4555,1.4384],
  ['Nov 30',4503,1.3332],['Dec 1',4561,1.4274],['Dec 2',4551,1.3629],['Dec 3',4555,1.3836],
  ['Dec 4',4587,1.4956],['Dec 5',4232,1.3381],['Dec 6',4475,1.4615],['Dec 7',4520,1.4822],
  ['Dec 8',4458,1.3637],['Dec 9',4442,1.3653],['Dec 10',4450,1.2041],
]

export default function HyperliquidLongShortDec26Chart() {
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
          labels: HL.map((d) => d[0]),
          datasets: [
            {
              label: 'Long/short trader ratio',
              type: 'line' as const,
              data: HL.map((d) => d[2]),
              borderColor: '#a0622a',
              backgroundColor: 'rgba(160,98,42,0.07)',
              borderWidth: 2,
              pointRadius: 0,
              fill: true,
              tension: 0.25,
              yAxisID: 'y',
              order: 1,
            },
            {
              label: 'Accounts holding a BTC position',
              data: HL.map((d) => d[1]),
              backgroundColor: 'rgba(98,126,234,0.30)',
              borderRadius: 1,
              yAxisID: 'y2',
              order: 2,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: (ctx) => {
                  const v = ctx.parsed.y ?? 0
                  return ctx.datasetIndex === 0
                    ? `Ratio: ${v.toFixed(2)}`
                    : `Accounts: ${v.toLocaleString('en-US')}`
                },
              },
            },
          },
          scales: {
            x: { grid: { display: false }, ticks: { ...TICK, font: { size: 9, family: 'Inter' }, maxRotation: 45, autoSkip: true, maxTicksLimit: 18 } },
            y: {
              position: 'left',
              min: 1,
              max: 2.4,
              grid: GRID,
              ticks: { ...TICK, color: '#a0622a', callback: (v) => Number(v).toFixed(1) },
            },
            y2: {
              position: 'right',
              min: 0,
              max: 6000,
              grid: { drawOnChartArea: false },
              ticks: { ...TICK, color: '#627eea', callback: (v) => Number(v).toLocaleString('en-US') },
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
        Hyperliquid BTC Long/Short Trader Ratio
      </h3>
      <p style={{ fontSize: 11, color: '#7a7a7a', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 14 }}>
        Daily · Accounts holding a BTC position · October 1 to December 10, 2026
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        {[
          { label: 'Oct 1 ratio', value: '1.88', color: '#1a1a1a', note: 'Longs per short' },
          { label: 'Q4 high', value: '2.22', color: '#2a6b3a', note: 'Oct 23' },
          { label: 'Dec 10 ratio', value: '1.20', color: '#8b2020', note: 'Lowest of the quarter' },
          { label: 'Accounts with BTC position', value: '−12%', color: '#8b2020', note: '5,084 to 4,450' },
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
          { label: 'Long/short trader ratio', c: '#a0622a' },
          { label: 'Accounts holding a BTC position', c: '#627eea' },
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
        Source: CoinGlass · Hyperliquid long/short trader ratio, BTC, daily (00:00 UTC)
      </p>
    </div>
  )
}
