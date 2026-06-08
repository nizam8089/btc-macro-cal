import BTCPriceWidget from '@/components/BTCPriceWidget'
import LiveCalendarWidget from '@/components/LiveCalendarWidget'
import ETFFlowTable from '@/components/ETFFlowTable'
import DXYWidget from '@/components/DXYWidget'
import TreasuryWidget from '@/components/TreasuryWidget'

export default function Dashboard() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <BTCPriceWidget />
        <DXYWidget />
        <TreasuryWidget />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass rounded-xl p-5">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            Today's High Impact Events
          </h2>
          <LiveCalendarWidget />
        </div>
        <div className="glass rounded-xl p-5">
          <h2 className="text-lg font-semibold mb-4">BTC ETF Flows (Last 7 days)</h2>
          <ETFFlowTable />
        </div>
      </div>
    </main>
  )
}
