import React, { useEffect, useState } from 'react'
import api from '../api'

type Stats = {
  total: number
  counts: Record<string, number>
}

export default function Stats() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api.get('/datasets/stats')
      .then(res => {
        // if response shape is unexpected, fallback to computing from /datasets
        if (res.data && typeof res.data.total === 'number' && res.data.counts) {
          setStats(res.data)
        } else {
          throw new Error('unexpected stats shape')
        }
      })
      .catch((err) => {
        console.error('stats fetch failed, falling back to /datasets:', err)
        setError(null)
        // fallback: fetch all datasets and compute counts client-side
        api.get('/datasets').then(r => {
          const list = r.data as Array<any>
          const counts: Record<string, number> = {}
          for (const it of list) {
            const t = it.type || 'Tabular'
            counts[t] = (counts[t] || 0) + 1
          }
          setStats({ total: list.length, counts })
        }).catch(e => {
          console.error('fallback /datasets fetch failed', e)
          setError('Unable to load stats')
        })
      })
  }, [])

  if (!stats) return <div className="p-3 bg-white rounded shadow">{error || 'Loading stats...'}</div>

  return (
    <div className="p-3 bg-white rounded shadow">
      <div className="text-sm text-gray-600">Total Datasets: <span className="font-semibold">{stats.total}</span></div>
      <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {Object.entries(stats.counts).map(([k,v]) => (
          <div key={k} className="p-2 bg-gray-50 rounded border">
            <div className="text-xs text-gray-500">{k}</div>
            <div className="text-lg font-medium">{v}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
