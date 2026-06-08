'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import ImpactBadge from './ImpactBadge'
import { format } from 'date-fns'

export default function LiveCalendarWidget() {
  const [events, setEvents] = useState<any[]>([])
  useEffect(() => {
    const today = format(new Date(), 'yyyy-MM-dd')
    fetch(`/api/calendar?from=${today}&to=${today}`)
      .then(r => r.json())
      .then(d => setEvents(d.filter((e: any) => e.impact === 'High')))
  }, [])
  // Realtime subscription
  useEffect(() => {
    const channel = supabase
      .channel('economic-events')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'economic_events' }, (payload) => {
        setEvents(prev => {
          if (payload.eventType === 'INSERT') return [...prev, payload.new]
          if (payload.eventType === 'UPDATE') return prev.map(ev => ev.id === payload.new.id ? payload.new : ev)
          if (payload.eventType === 'DELETE') return prev.filter(ev => ev.id !== payload.old.id)
          return prev
        })
      })
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [])
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="text-xs text-gray-400 uppercase">
            <th className="py-3 px-4 text-left">Time</th>
            <th className="py-3 px-4 text-left">Event</th>
            <th className="py-3 px-4 text-left">Impact</th>
            <th className="py-3 px-4 text-left">Forecast</th>
            <th className="py-3 px-4 text-left">Previous</th>
          </tr>
        </thead>
        <tbody>
          {events.map(ev => (
            <tr key={ev.id} className="border-b border-gray-800/50 hover:bg-gray-800/40 transition-colors">
              <td className="py-3 px-4 font-mono text-sm">{format(new Date(ev.date_time), 'HH:mm')}</td>
              <td className="py-3 px-4 font-medium">{ev.event_name}</td>
              <td className="py-3 px-4"><ImpactBadge impact={ev.impact} /></td>
              <td className="py-3 px-4 font-mono">{ev.forecast ?? '-'}</td>
              <td className="py-3 px-4 font-mono">{ev.previous ?? '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
