'use client'
import { useEffect, useState } from 'react'

export default function TreasuryWidget() {
  const [yield10, setYield10] = useState<number | null>(null)
  useEffect(() => {
    // FRED: DGS10
    fetch('/api/macro-data?series=DGS10')
      .then(r => r.json())
      .then(d => setYield10(d.value))
  }, [])
  return (
    <div className="glass p-5 rounded-xl">
      <div className="text-gray-400 text-sm">10Y Treasury</div>
      <div className="text-2xl font-bold">{yield10 ? yield10.toFixed(2) + '%' : '--'}</div>
    </div>
  )
}
