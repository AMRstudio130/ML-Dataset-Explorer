import React from 'react'
import { Dataset } from '../types'

type Props = {
  ds: Dataset
  onEdit: (d: Dataset) => void
  onDelete: (id: number) => void
}

export default function DatasetCard({ ds, onEdit, onDelete }: Props) {
  return (
    <div className="bg-white shadow rounded p-4">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold">{ds.name}</h3>
          <p className="text-sm text-gray-600">{ds.description}</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">{ds.type}</div>
          <div className="text-xs text-gray-400">Status: {ds.status}</div>
        </div>
      </div>
      <div className="mt-3 flex justify-between items-center text-sm text-gray-700">
        <div>
          Rows: <span className="font-medium">{ds.rows}</span>
          {'  '}| Features: <span className="font-medium">{ds.features}</span>
        </div>
        <div className="space-x-2">
          <button onClick={() => onEdit(ds)} className="px-3 py-1 bg-blue-600 text-white rounded text-sm">Edit</button>
          <button onClick={() => onDelete(ds.id)} className="px-3 py-1 bg-red-500 text-white rounded text-sm">Delete</button>
        </div>
      </div>
    </div>
  )
}
