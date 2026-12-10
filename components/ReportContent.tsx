'use client'

import type { ComponentType } from 'react'
import BtcEthQ1Chart from './charts/BtcEthQ1Chart'
import FearGreedQ1Chart from './charts/FearGreedQ1Chart'
import HyperliquidQ1Chart from './charts/HyperliquidQ1Chart'
import GlobalAssetsChart from './charts/GlobalAssetsChart'
import HalvingTimelineChart from './charts/HalvingTimelineChart'
import BtcEthQ2Chart from './charts/BtcEthQ2Chart'
import FearGreedQ2Chart from './charts/FearGreedQ2Chart'
import RwaGrowthQ2Chart from './charts/RwaGrowthQ2Chart'
import FearGreedSep26Chart from './charts/FearGreedSep26Chart'
import UnitBtcWeightSep26Chart from './charts/UnitBtcWeightSep26Chart'
import Hip3RwaOiSep26Chart from './charts/Hip3RwaOiSep26Chart'
import FearGreedDec26Chart from './charts/FearGreedDec26Chart'
import HyperliquidLongShortDec26Chart from './charts/HyperliquidLongShortDec26Chart'
import BtcDrawdownCyclesDec26Chart from './charts/BtcDrawdownCyclesDec26Chart'

/* ── Chart registry ───────────────────────────────────────
   To add a new chart:
   1. Create components/charts/YourChart.tsx
   2. Import it above
   3. Add an entry here: 'your-chart-name': YourChart
─────────────────────────────────────────────────────────── */
const CHARTS: Record<string, ComponentType> = {
  'btc-eth-q1':        BtcEthQ1Chart,
  'fear-greed-q1':     FearGreedQ1Chart,
  'hyperliquid-q1':    HyperliquidQ1Chart,
  'global-assets':     GlobalAssetsChart,
  'halving-timeline':  HalvingTimelineChart,
  'btc-eth-q2':        BtcEthQ2Chart,
  'fear-greed-q2':     FearGreedQ2Chart,
  'rwa-growth-q2':     RwaGrowthQ2Chart,
  'fear-greed-sep26':      FearGreedSep26Chart,
  'unit-btc-weight-sep26': UnitBtcWeightSep26Chart,
  'hip3-rwa-oi-sep26':     Hip3RwaOiSep26Chart,
  'fear-greed-dec26':             FearGreedDec26Chart,
  'hyperliquid-long-short-dec26': HyperliquidLongShortDec26Chart,
  'btc-drawdown-cycles-dec26':    BtcDrawdownCyclesDec26Chart,
}

// Accept full-width ｛｝： too — typing the placeholder with a Chinese IME
// produces those instead of ASCII {}:.
const SHORTCODE = /[{｛]{2}chart[:：]([^}｝]+)[}｝]{2}/g

export default function ReportContent({ html }: { html: string }) {
  // Split content by {{chart:xxx}} placeholders
  const parts = html.split(SHORTCODE)
  // parts alternates: htmlString, chartName, htmlString, chartName, ...

  return (
    <div className="report-content">
      {parts.map((part, i) => {
        if (i % 2 === 1) {
          // odd indexes are chart names.
          // Directus's rich-text editor may "beautify" hyphens into en/em
          // dashes (U+2013, U+2014, etc.), so normalize them back first.
          const name = part.trim().replace(/[‐-―−]/g, '-')
          const ChartComponent = CHARTS[name]
          if (!ChartComponent) {
            // Unknown chart — show a placeholder so authors know the name is wrong
            return (
              <div key={i} style={{
                border: '1px dashed #e5e5e5',
                padding: '16px',
                margin: '24px 0',
                fontSize: 12,
                color: '#7a7a7a',
                fontFamily: 'var(--font-sans)',
              }}>
                Chart not found: <code>{name}</code>
              </div>
            )
          }
          return <ChartComponent key={i} />
        }
        // even indexes are HTML content
        if (!part) return null
        return <div key={i} dangerouslySetInnerHTML={{ __html: part }} />
      })}
    </div>
  )
}
