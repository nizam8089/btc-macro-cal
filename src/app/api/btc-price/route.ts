import { NextResponse } from 'next/server'
import { getBTCPrice } from '@/lib/api'

export async function GET() {
  const price = await getBTCPrice()
  return NextResponse.json({ price })
}
