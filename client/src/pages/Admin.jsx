import { useState, useEffect } from 'react'
import api from '../utils/api'

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  reviewed: 'bg-blue-100 text-blue-700',
  accepted: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700'
}

export default function Admin() {
  const [submissions, setSubmissions] = useState([])
  const [filter, setFilter] = useState({ role: '', status: '' })

  const fetchSubmissions = async () => {
    try {
      const params = {}
      if (filter.role) params.role = filter.role
      if (filter.status) params.status = filter.status
      const res = await api.get('/submissions', { params })
      setSubmissions(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => { fetchSubmissions() }, [filter])

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/submissions/${id}`, { status })
      fetchSubmissions()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="min-h-screen bg-purple-50 p-8">
      <h2 className="text-2xl font-bold text-purple-700 mb-6">Admin Dashboard</h2>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <select
          className="border border-gray-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-300"
          value={filter.role}
          onChange={e => setFilter({ ...filter, role: e.target.value })}
        >
          <option value="">All Roles</option>
          <option value="frontend">Frontend</option>
          <option value="fullstack">Full Stack</option>
          <option value="webdev">Web Dev</option>
        </select>

        <select
          className="border border-gray-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-300"
          value={filter.status}
          onChange={e => setFilter({ ...filter, status: e.target.value })}
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="reviewed">Reviewed</option>
          <option value="accepted">Accepted</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-purple-100 text-purple-700">
            <tr>
              {['Name', 'Email', 'Role', 'GitHub', 'Message', 'Status', 'Action'].map(h => (
                <th key={h} className="text-left p-4 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {submissions.length === 0 ? (
              <tr><td colSpan={7} className="text-center p-8 text-gray-400">No submissions yet</td></tr>
            ) : submissions.map(s => (
              <tr key={s._id} className="border-t border-gray-100 hover:bg-purple-50 transition">
                <td className="p-4 font-medium">{s.name}</td>
                <td className="p-4 text-gray-500">{s.email}</td>
                <td className="p-4 capitalize">{s.role}</td>
                <td className="p-4">
                  <a href={s.githubLink} target="_blank" rel="noreferrer" className="text-purple-600 underline">Link</a>
                </td>
                <td className="p-4 text-gray-500 max-w-xs truncate">{s.message || '—'}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[s.status]}`}>
                    {s.status}
                  </span>
                </td>
                <td className="p-4">
                  <select
                    className="border border-gray-200 rounded-lg p-1 text-xs focus:outline-none"
                    value={s.status}
                    onChange={e => updateStatus(s._id, e.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}