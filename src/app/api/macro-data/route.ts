import { NextResponse } from 'next/server'
import { fetchFREDSeries } from '@/lib/api'
import { supabaseAdmin } from '@/lib/supabase'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const series = searchParams.get('series')
  if (!series) return NextResponse.json({ error: 'Series required' }, { status: 400 })

  const today = new Date().toISOString().split('T')[0]
  const lastMonth = new Date(Date.now() - 30*86400000).toISOString().split('T')[0]

  const { data: dbData } = await supabaseAdmin
    .from('macro_series')
    .select('value')
    .eq('series_id', series)
    .order('date', { ascending: false })
    .limit(1)

  if (dbData && dbData.length > 0) {
    return NextResponse.json({ value: dbData[0].value })
  }

  try {
    const observations = await fetchFREDSeries(series, lastMonth, today)
    const latest = observations[observations.length - 1]
    if (latest) {
      await supabaseAdmin.from('macro_series').upsert(
        { series_id: series, date: latest.date, value: latest.value },
        { onConflict: 'series_id,date' }
      )
      return NextResponse.json({ value: latest.value })
    }
    return NextResponse.json({ value: null })
  } catch {
    return NextResponse.json({ error: 'FRED fetch failed' }, { status: 500 })
  }
}
