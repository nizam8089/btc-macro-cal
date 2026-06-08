import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { fetchFMPCalendar } from '@/lib/api'
import { format } from 'date-fns'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const from = searchParams.get('from') || format(new Date(), 'yyyy-MM-dd')
  const to = searchParams.get('to') || format(new Date(Date.now() + 7*86400000), 'yyyy-MM-dd')

  let { data: events } = await supabaseAdmin
    .from('economic_events')
    .select('*')
    .gte('date_time', from)
    .lte('date_time', `${to}T23:59:59`)
    .order('date_time', { ascending: true })

  if (events && events.length > 0) return NextResponse.json(events)

  try {
    const fmpData = await fetchFMPCalendar(from, to)
    const mapped = fmpData.map((ev: any) => ({
      event_name: ev.event,
      country: ev.country,
      impact: ev.impact,
      date_time: new Date(ev.date + ' ' + (ev.time || '00:00:00')).toISOString(),
      actual: ev.actual || null,
      forecast: ev.forecast || null,
      previous: ev.previous || null,
      category: ev.category || '',
      importance: ['NFP', 'CPI', 'Core CPI', 'PPI', 'FOMC', 'GDP', 'Unemployment', 'ISM PMI', 'Retail Sales', 'Jobless Claims'].includes(ev.event) ? 1 : 0
    }))
    if (mapped.length) await supabaseAdmin.from('economic_events').upsert(mapped, { onConflict: 'id' })
    return NextResponse.json(mapped)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch calendar' }, { status: 500 })
  }
}
