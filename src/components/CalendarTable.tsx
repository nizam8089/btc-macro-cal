'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import ImpactBadge from './ImpactBadge'
import { format, subDays, addDays } from 'date-fns'

export default function CalendarTable() {
  const [events, setEvents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const today = format(new Date(), 'yyyy-MM-dd')
    const from = format(subDays(new Date(), 3), 'yyyy-MM-dd')
    const to = format(addDays(new Date(), 7), 'yyyy-MM-dd')

    fetch(`/api/calendar?from=${from}&to=${to}`)
      .then(res => res.json())
      .then(data => {
        setEvents(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  // Realtime updates
  useEffect(() => {
    const channel = supabase
      .channel('calendar-events')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'economic_events' }, (payload) => {
        setEvents((prev) => {
          if (payload.eventType === 'INSERT') return [...prev, payload.new]
          if (payload.eventType === 'UPDATE')
            return prev.map(ev => ev.id === payload.new.id ? payload.new : ev)
          if (payload.eventType === 'DELETE')
            return prev.filter(ev => ev.id !== payload.old.id)
          return prev
        })
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  if (loading) {
    return (
      <div className="text-center py-8 text-gray-400">Loading calendar...</div>
    )
  }

  if (!events.length) {
    return (
      <div className="text-center py-8 text-gray-400">No events found for this period.</div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="text-xs text-gray-400 uppercase">
            <th className="py-3 px-4 text-left">Date</th>
            <th className="py-3 px-4 text-left">Time</th>
            <th className="py-3 px-4 text-left">Country</th>
            <th className="py-3 px-4 text-left">Event</th>
            <th className="py-3 px-4 text-left">Impact</th>
            <th className="py-3 px-4 text-left">Actual</th>
            <th className="py-3 px-4 text-left">Forecast</th>
            <th className="py-3 px-4 text-left">Previous</th>
          </tr>
        </thead>
        <tbody>
          {events.map((ev) => (
            <tr key={ev.id} className="border-b border-gray-800/50 hover:bg-gray-800/40 transition-colors">
              <td className="py-3 px-4 text-sm text-gray-300">
                {format(new Date(ev.date_time), 'MMM dd, yyyy')}
              </td>
              <td className="py-3 px-4 font-mono text-sm">
                {format(new Date(ev.date_time), 'HH:mm')}
              </td>
              <td className="py-3 px-4">{ev.country}</td>
              <td className="py-3 px-4 font-medium">{ev.event_name}</td>
              <td className="py-3 px-4"><ImpactBadge impact={ev.impact} /></td>
              <td className={`py-3 px-4 font-mono font-semibold ${ev.actual ? (parseFloat(ev.actual) > parseFloat(ev.forecast || '0') ? 'text-green-400' : 'text-red-400') : 'text-gray-500'}`}>
                {ev.actual ?? '-'}
              </td>
              <td className="py-3 px-4 font-mono">{ev.forecast ?? '-'}</td>
              <td className="py-3 px-4 font-mono">{ev.previous ?? '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
