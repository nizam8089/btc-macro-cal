export interface EconomicEvent {
  id: string
  event_name: string
  country: string
  impact: 'High' | 'Medium' | 'Low'
  date_time: string
  actual: string | null
  forecast: string | null
  previous: string | null
  category: string
  importance: number
}
export interface ETFFlow {
  date: string
  total_flow: number | null
  blackrock_flow: number | null
  fidelity_flow: number | null
  other_flow: number | null
}
