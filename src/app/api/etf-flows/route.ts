import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { fetchETFFlows } from '@/lib/api'

export async function GET() {
  const flows = await fetchETFFlows()
  await supabaseAdmin.from('etf_flows').upsert(flows, { onConflict: 'date' })
  return NextResponse.json(flows)
}
