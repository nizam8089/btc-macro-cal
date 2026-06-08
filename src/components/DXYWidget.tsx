'use client'
import { useEffect, useState } from 'react'

export default function DXYWidget() {
  const [dxy, setDxy] = useState<number | null>(null)
  useEffect(() => {
    // FRED series ID for DXY: DTWEXBGS
    fetch('/api/macro-data?series=DTWEXBGS')
      .then(r => r.json())
      .then(d => setDxy(d.value))
  }, [])
  return (
    <div className="glass p-5 rounded-xl">
      <div className="text-gray-400 text-sm">DXY</div>
      <div className="text-2xl font-bold">{dxy ? dxy.toFixed(2) : '--'}</div>
    </div>
  )
}
