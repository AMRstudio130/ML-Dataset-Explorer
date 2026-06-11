import React, { useEffect, useState } from 'react'
import api from './api'
import { Dataset } from './types'
import DatasetCard from './components/DatasetCard'
import DatasetForm from './components/DatasetForm'
import Stats from './components/Stats'

export default function App() {
  const [datasets, setDatasets] = useState<Dataset[]>([])
  const [editing, setEditing] = useState<Dataset | null>(null)
  const [showForm, setShowForm] = useState(false)

  async function load() {
    const res = await api.get('/datasets')
    setDatasets(res.data)
  }

  useEffect(() => {
    load()
  }, [])

  async function handleCreate(data: Partial<Dataset>) {
    await api.post('/datasets', data)
    setShowForm(false)
    load()
  }

  async function handleUpdate(data: Partial<Dataset>) {
    if (!editing) return
    await api.put(`/datasets/${editing.id}`, data)
    setEditing(null)
    setShowForm(false)
    load()
  }

  async function handleDelete(id: number) {
    if (!confirm('Delete dataset?')) return
    await api.delete(`/datasets/${id}`)
    load()
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">ML Dataset Explorer</h1>
        <div className="space-x-2">
          <button onClick={() => { setEditing(null); setShowForm(!showForm) }} className="px-3 py-1 bg-indigo-600 text-white rounded">New Dataset</button>
        </div>
      </header>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2"><Stats /></div>
      </div>

      {showForm && (
        <div className="mb-6 bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-2">{editing ? 'Edit Dataset' : 'Create Dataset'}</h2>
          <DatasetForm onSubmit={editing ? handleUpdate : handleCreate} initial={editing || undefined} />
        </div>
      )}

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {datasets.map(ds => (
          <DatasetCard key={ds.id} ds={ds} onEdit={(d) => { setEditing(d); setShowForm(true) }} onDelete={handleDelete} />
        ))}
      </section>
    </div>
  )
}
