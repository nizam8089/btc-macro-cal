import { supabaseAdmin } from './supabase'

// FMP Calendar
export async function fetchFMPCalendar(from: string, to: string) {
  const key = process.env.FMP_API_KEY
  const url = `https://financialmodelingprep.com/api/v3/economic_calendar?from=${from}&to=${to}&apikey=${key}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('FMP fetch failed')
  return res.json()
}

// FRED series
export async function fetchFREDSeries(seriesId: string, start: string, end: string) {
  const key = process.env.FRED_API_KEY
  const url = `https://api.stlouisfed.org/fred/series/observations?series_id=${seriesId}&api_key=${key}&file_type=json&observation_start=${start}&observation_end=${end}`
  const res = await fetch(url)
  const data = await res.json()
  return data.observations.map((obs: any) => ({
    date: obs.date,
    value: parseFloat(obs.value)
  }))
}

// BTC Price from CoinGecko
let cachedPrice: { price: number; timestamp: number } | null = null
export async function getBTCPrice() {
  if (cachedPrice && Date.now() - cachedPrice.timestamp < 60_000) {
    return cachedPrice.price
  }
  const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd')
  const json = await res.json()
  const price = json.bitcoin.usd
  cachedPrice = { price, timestamp: Date.now() }
  return price
}

// ETF Flows from Farside
export async function fetchETFFlows() {
  const res = await fetch('https://farside.co.uk/api/btc/flow')
  const data = await res.json()
  const today = new Date()
  const flows = []
  for (let i = 0; i < 7; i++) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    const dateStr = d.toISOString().split('T')[0]
    if (data[dateStr]) {
      flows.push({
        date: dateStr,
        total_flow: data[dateStr].total ?? null,
        blackrock_flow: data[dateStr].blackrock ?? null,
        fidelity_flow: data[dateStr].fidelity ?? null,
        other_flow: data[dateStr].other ?? null
      })
    }
  }
  return flows.reverse()
}
