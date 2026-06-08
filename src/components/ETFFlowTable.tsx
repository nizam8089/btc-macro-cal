'use client'
import { useEffect, useState } from 'react'

export default function ETFFlowTable() {
  const [flows, setFlows] = useState<any[]>([])
  useEffect(() => {
    fetch('/api/etf-flows').then(r => r.json()).then(setFlows)
  }, [])
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="text-xs text-gray-400 uppercase">
            <th className="py-3 px-4 text-left">Date</th>
            <th className="py-3 px-4 text-left">Total</th>
            <th className="py-3 px-4 text-left">BlackRock</th>
            <th className="py-3 px-4 text-left">Fidelity</th>
          </tr>
        </thead>
        <tbody>
          {flows.map(f => (
            <tr key={f.date} className="border-b border-gray-800/50 hover:bg-gray-800/40 transition-colors">
              <td className="py-3 px-4 text-sm">{f.date}</td>
              <td className={`py-3 px-4 font-mono font-medium ${f.total_flow > 0 ? 'text-green-400' : 'text-red-400'}`}>
                {f.total_flow ? `${f.total_flow > 0 ? '+' : ''}${f.total_flow}M` : '-'}
              </td>
              <td className="py-3 px-4 font-mono">{f.blackrock_flow ?? '-'}</td>
              <td className="py-3 px-4 font-mono">{f.fidelity_flow ?? '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
