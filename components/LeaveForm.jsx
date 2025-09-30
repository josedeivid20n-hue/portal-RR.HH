'use client'
import { useState } from 'react'

export default function LeaveForm() {
  const [form, setForm] = useState({
    urgency: 'Standard',
    requestedFor: '',
    start: '',
    end: '',
    file: null
  })

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function handleFile(e) {
    setForm(prev => ({ ...prev, file: e.target.files[0] }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    alert('Solicitud enviada (simulada)')
    console.log('Datos:', form)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow max-w-2xl">
      <label className="block mb-3">
        <span className="text-sm font-medium">Urgency</span>
        <select name="urgency" value={form.urgency} onChange={handleChange} className="mt-1 block w-full border rounded px-3 py-2">
          <option>Standard</option>
          <option>High</option>
        </select>
      </label>

      <label className="block mb-3">
        <span className="text-sm font-medium">Requested on Behalf of This User</span>
        <input name="requestedFor" value={form.requestedFor} onChange={handleChange} placeholder="Usuario" className="mt-1 block w-full border rounded px-3 py-2" />
      </label>

      <label className="block mb-3">
        <span className="text-sm font-medium">Start Date</span>
        <input type="date" name="start" value={form.start} onChange={handleChange} className="mt-1 block w-full border rounded px-3 py-2" />
      </label>

      <label className="block mb-3">
        <span className="text-sm font-medium">End Date</span>
        <input type="date" name="end" value={form.end} onChange={handleChange} className="mt-1 block w-full border rounded px-3 py-2" />
      </label>

      <label className="block mb-3">
        <span className="text-sm font-medium">Upload Document</span>
        <input type="file" onChange={handleFile} className="mt-1 block w-full" />
      </label>

      <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded mt-3">Enviar</button>
    </form>
  )
}