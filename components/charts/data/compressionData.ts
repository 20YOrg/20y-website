/**
 * compressionData.ts
 * Cycle compression for "The Nine-Year Cycle": growth between cycle lows, and the depth of each bear market.
 * Figures from 2013 onward match the December 2026 market report (BtcDrawdownCyclesDec26Chart).
 *
 * GROWTH BETWEEN CYCLE LOWS (annualised, compound)
 * rate = (next low / previous low) ^ (1 / years between them) - 1
 * Cycle lows (intraday):
 * - 18 Nov 2011  $2.10    Nasdaq / CoinMetrics ("Bitcoin Bear Markets: What, Why, When?")
 * - Jan 2015     ~$170    market report
 * - Dec 2018     ~$3,200  market report
 * - Nov 2022     $15,516  market report
 * - 5 Dec 2026   $40,800  market report; CoinDesk (16 Dec 2026), Coinbase/Binance data.
 *                         Treated as the cycle low by assumption; confirmed only in hindsight.
 * Results: 81.0x over 3.16 yrs = 302%/yr; 18.8x over 3.92 yrs = 111.5%/yr;
 *          4.85x over 3.93 yrs = 49.4%/yr; 2.63x over 4.04 yrs = 27.0%/yr.
 *
 * BEAR-MARKET DRAWDOWNS (peak to cycle low), from the market report
 * - 2015: -85% ($1,150 to ~$170)      - 2018: -84% ($19,800 to ~$3,200)
 * - 2022: -77.5% ($68,906 to $15,516) - 2026: -67.7% ($126,200 to ~$40,800)
 * The 2011 bear market (about -93%, $32 to $2.10) is left out so both panels cover the same four cycles.
 */

export type CycleBar = { label: string; value: number; assumed?: boolean };

export const growthBetweenLows: CycleBar[] = [
  { label: '2011 to 2015', value: 302.2 },
  { label: '2015 to 2018', value: 111.5 },
  { label: '2018 to 2022', value: 49.4 },
  { label: '2022 to 2026', value: 27.0, assumed: true },
];

export const bearDrawdowns: CycleBar[] = [
  { label: '2015', value: -85 },
  { label: '2018', value: -84 },
  { label: '2022', value: -77.5 },
  { label: '2026', value: -67.7, assumed: true },
];
