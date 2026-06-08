'use client'
import { useEffect, useState } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function BTCPriceWidget() {
  const [data, setData] = useState({ price: 0, change24h: 0 })
  useEffect(() => {
    fetch('/api/btc-price')
      .then(r => r.json())
      .then(d => setData({ price: d.price, change24h: d.change24h ?? 0 }))
  }, [])
  return (
    <div className="glass p-5 rounded-xl">
      <div className="text-gray-400 text-sm uppercase tracking-wider mb-1">Bitcoin</div>
      <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
        {data.price ? `$${data.price.toLocaleString()}` : '--'}
      </div>
      <div className={`flex items-center gap-1 text-sm mt-2 ${data.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
        {data.change24h >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
        <span>{data.change24h?.toFixed(2)}% (24h)</span>
      </div>
    </div>
  )
}
