/**
 * compressionData.ts
 * Cycle compression for "The Nine-Year Cycle": growth between cycle lows, and the depth of each bear market.
 *
 * GROWTH BETWEEN CYCLE LOWS (annualised, compound)
 * rate = (next low / previous low) ^ (1 / years between them) - 1
 * Cycle lows (intraday):
 * - 18 Nov 2011  $2.10    Nasdaq / CoinMetrics ("Bitcoin Bear Markets: What, Why, When?")
 * - 14 Jan 2015  $175     Nasdaq / CoinMetrics
 * - 15 Dec 2018  $3,122   Digital Surge cycle report (June 2026)
 * - 21 Nov 2022  $15,476  widely reported cycle low
 * - 5 Dec 2026   $40,800  CoinDesk (16 Dec 2026), Coinbase/Binance data.
 *                         Treated as the cycle low by assumption; confirmed only in hindsight.
 * Results: 83.3x over 3.16 yrs = 306%/yr; 17.8x over 3.92 yrs = 108.6%/yr;
 *          5.0x over 3.93 yrs = 50.2%/yr; 2.6x over 4.04 yrs = 27.1%/yr.
 *
 * BEAR-MARKET DRAWDOWNS (peak to cycle low)
 * - 2015: -87%, 2018: -84%, 2022: -78% (Digital Surge, "Where are we in the crypto cycle?")
 * - 2026: -67.3% ($124,720 on 5 Oct 2025 to $40,800 on 5 Dec 2026; own calculation)
 * The 2011 bear market (about -93%, $32 to $2.10) is left out so both panels cover the same four cycles.
 */

export type CycleBar = { label: string; value: number; assumed?: boolean };

export const growthBetweenLows: CycleBar[] = [
  { label: '2011 to 2015', value: 306 },
  { label: '2015 to 2018', value: 108.6 },
  { label: '2018 to 2022', value: 50.2 },
  { label: '2022 to 2026', value: 27.1, assumed: true },
];

export const bearDrawdowns: CycleBar[] = [
  { label: '2015', value: -87 },
  { label: '2018', value: -84 },
  { label: '2022', value: -78 },
  { label: '2026', value: -67.3, assumed: true },
];
