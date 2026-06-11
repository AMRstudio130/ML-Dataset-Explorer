import React, { useState, useEffect } from 'react'
import { Dataset } from '../types'

type Props = {
  onSubmit: (data: Partial<Dataset>) => void
  initial?: Partial<Dataset>
}

export default function DatasetForm({ onSubmit, initial }: Props) {
  const [name, setName] = useState(initial?.name || '')
  const [description, setDescription] = useState(initial?.description || '')
  const [type, setType] = useState(initial?.type || 'Tabular')
  const [rows, setRows] = useState(initial?.rows ?? 0)
  const [features, setFeatures] = useState(initial?.features ?? 0)
  const [status, setStatus] = useState(initial?.status || 'Not Explored')

  useEffect(() => {
    if (initial) {
      setName(initial.name || '')
      setDescription(initial.description || '')
      setType(initial.type || 'Tabular')
      setRows(initial.rows ?? 0)
      setFeatures(initial.features ?? 0)
      setStatus(initial.status || 'Not Explored')
    }
  }, [initial])

  function submit(e: React.FormEvent) {
    e.preventDefault()
    onSubmit({ name, description, type, rows, features, status })
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <div>
        <label className="block text-sm">Name</label>
        <input required value={name} onChange={e => setName(e.target.value)} className="w-full border rounded px-2 py-1" />
      </div>
      <div>
        <label className="block text-sm">Description</label>
        <input value={description} onChange={e => setDescription(e.target.value)} className="w-full border rounded px-2 py-1" />
      </div>
      <div className="flex gap-2">
        <div className="flex-1">
          <label className="block text-sm">Type</label>
          <select value={type} onChange={e => setType(e.target.value)} className="w-full border rounded px-2 py-1">
            <option>Tabular</option>
            <option>Image</option>
            <option>Text</option>
            <option>Audio</option>
          </select>
        </div>
        <div>
          <label className="block text-sm">Rows</label>
          <input type="number" value={rows} onChange={e => setRows(Number(e.target.value))} className="w-24 border rounded px-2 py-1" />
        </div>
        <div>
          <label className="block text-sm">Features</label>
          <input type="number" value={features} onChange={e => setFeatures(Number(e.target.value))} className="w-24 border rounded px-2 py-1" />
        </div>
      </div>
      <div>
        <label className="block text-sm">Status</label>
        <select value={status} onChange={e => setStatus(e.target.value)} className="w-full border rounded px-2 py-1">
          <option>Not Explored</option>
          <option>Exploring</option>
          <option>Ready for Training</option>
          <option>Trained</option>
        </select>
      </div>
      <div className="text-right">
        <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">Save</button>
      </div>
    </form>
  )
}
