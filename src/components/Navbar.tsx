'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Dashboard' },
  { href: '/calendar', label: 'Calendar' },
  { href: '/macro', label: 'Macro' },
  { href: '/news', label: 'News' },
]

export default function Navbar() {
  const pathname = usePathname()
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-gray-950/70 border-b border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-yellow-400 flex items-center justify-center text-black font-bold text-lg">₿</div>
          <span className="font-bold text-xl">BTC Macro</span>
        </div>
        <div className="flex gap-1">
          {links.map(l => (
            <Link key={l.href} href={l.href} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${pathname === l.href ? 'bg-gray-800 text-white' : 'text-gray-300 hover:bg-gray-800/50'}`}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
