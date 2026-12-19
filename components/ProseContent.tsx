'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'

function ChartPlaceholder() {
  return (
    <div style={{
      height: 80,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#bbbbbb',
      fontSize: 13,
      fontFamily: 'var(--font-sans)',
    }}>
      Loading chart…
    </div>
  )
}

const CHART_COMPONENTS: Record<string, React.ComponentType> = {
  'halving-timeline': dynamic(() => import('./charts/HalvingTimelineChart'), { ssr: false, loading: ChartPlaceholder }),
  'global-assets':    dynamic(() => import('./charts/GlobalAssetsChart'),    { ssr: false, loading: ChartPlaceholder }),
  'btc-eth-q2':       dynamic(() => import('./charts/BtcEthQ2Chart'),        { ssr: false, loading: ChartPlaceholder }),
  'fear-greed-q2':    dynamic(() => import('./charts/FearGreedQ2Chart'),     { ssr: false, loading: ChartPlaceholder }),
  'rwa-growth-q2':    dynamic(() => import('./charts/RwaGrowthQ2Chart'),     { ssr: false, loading: ChartPlaceholder }),
  'nine-year-cycle-price': dynamic(() => import('./charts/NineYearCyclePriceChart'), { ssr: false, loading: ChartPlaceholder }),
  'btc-gold-ratio':        dynamic(() => import('./charts/BtcGoldRatioChart'),       { ssr: false, loading: ChartPlaceholder }),
  'cycle-compression':     dynamic(() => import('./charts/CycleCompressionChart'),   { ssr: false, loading: ChartPlaceholder }),
}

function parseSegments(html: string): Array<{ type: 'html'; content: string } | { type: 'chart'; id: string }> {
  const segments: Array<{ type: 'html'; content: string } | { type: 'chart'; id: string }> = []
  // Match any name inside {{chart:...}}, then normalize dashes: Directus's
  // rich-text editor may turn hyphens into en/em dashes (U+2013, U+2014, …).
  // Full-width ｛｝： (from a Chinese IME) are accepted as well.
  const regex = /[{｛]{2}chart[:：]([^}｝]+)[}｝]{2}/g
  let last = 0
  let match: RegExpExecArray | null

  while ((match = regex.exec(html)) !== null) {
    if (match.index > last) {
      segments.push({ type: 'html', content: html.slice(last, match.index) })
    }
    segments.push({ type: 'chart', id: match[1].trim().replace(/[‐-―−]/g, '-') })
    last = match.index + match[0].length
  }

  if (last < html.length) {
    segments.push({ type: 'html', content: html.slice(last) })
  }

  return segments
}

export default function ProseContent({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    if (!ref.current) return
    const imgs = ref.current.querySelectorAll('img')
    imgs.forEach((img) => {
      img.style.opacity = '0'
      img.style.transition = 'opacity 0.4s ease'
      if (img.complete) {
        img.style.opacity = '1'
      } else {
        img.onload = () => { img.style.opacity = '1' }
      }
    })
  }, [html])

  const segments = parseSegments(html)
  const hasCharts = segments.some((s) => s.type === 'chart')

  const sharedStyle = {
    fontFamily: 'var(--font-sans)',
    fontSize: 16,
    color: '#4a4a4a',
    lineHeight: 1.75,
    marginBottom: 32,
  }

  if (!hasCharts) {
    return (
      <div
        ref={ref}
        className="prose-content"
        style={sharedStyle}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: html }}
      />
    )
  }

  return (
    <div ref={ref} className="prose-content" style={sharedStyle} suppressHydrationWarning>
      {segments.map((seg, i) => {
        if (seg.type === 'html') {
          return seg.content.trim()
            ? <div key={i} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: seg.content }} />
            : null
        }
        if (!mounted) return <ChartPlaceholder key={i} />
        const ChartComponent = CHART_COMPONENTS[seg.id]
        if (!ChartComponent) return null
        return <ChartComponent key={i} />
      })}
    </div>
  )
}
