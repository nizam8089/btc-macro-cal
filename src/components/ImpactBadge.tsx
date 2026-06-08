export default function ImpactBadge({ impact }: { impact: string }) {
  const colors: Record<string, string> = {
    High: 'bg-red-500/10 text-red-400 border-red-500/30',
    Medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
    Low: 'bg-green-500/10 text-green-400 border-green-500/30',
  }
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${colors[impact] || 'bg-gray-500/10 text-gray-400 border-gray-500/30'}`}>
      {impact}
    </span>
  )
}
