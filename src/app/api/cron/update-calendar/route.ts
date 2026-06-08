import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { fetchFMPCalendar } from '@/lib/api'
import { format, addDays } from 'date-fns'

export async function GET() {
  const from = format(new Date(), 'yyyy-MM-dd')
  const to = format(addDays(new Date(), 7), 'yyyy-MM-dd')
  try {
    const data = await fetchFMPCalendar(from, to)
    const events = data.map((ev: any) => ({
      event_name: ev.event,
      country: ev.country,
      impact: ev.impact,
      date_time: new Date(ev.date + ' ' + (ev.time || '00:00:00')).toISOString(),
      actual: ev.actual || null,
      forecast: ev.forecast || null,
      previous: ev.previous || null,
      category: ev.category || '',
      importance: ['NFP','CPI','Core CPI','PPI','FOMC','GDP','Unemployment','ISM PMI','Retail Sales','Jobless Claims'].includes(ev.event) ? 1 : 0
    }))
    await supabaseAdmin.from('economic_events').upsert(events, { onConflict: 'id' })
    return NextResponse.json({ success: true, count: events.length })
  } catch (err) {
    return NextResponse.json({ error: 'Cron failed' }, { status: 500 })
  }
}
