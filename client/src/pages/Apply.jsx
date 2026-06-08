import { useState } from 'react'
import api from '../utils/api'

export default function Apply() {
  const [form, setForm] = useState({
    name: '', email: '', role: 'fullstack',
    githubLink: '', deployedLink: '', message: ''
  })
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    try {
      await api.post('/submissions', form)
      setStatus('submitted')
    } catch (err) {
      setError(err.response?.data?.message || 'Submission failed')
    }
  }

  if (status === 'submitted') return (
    <div className="min-h-screen bg-purple-50 flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-md text-center">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-purple-700 mb-2">Form Submitted Successfully!</h2>
        <p className="text-gray-500">We'll review your application and get back to you soon.</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-purple-50 py-12 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-lg mx-auto">
        <h2 className="text-2xl font-bold text-purple-700 mb-1">Submit Your Task</h2>
        <p className="text-gray-500 text-sm mb-6">She Can Foundation — Full Stack Internship</p>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        {[
          { placeholder: 'Full Name', key: 'name' },
          { placeholder: 'Email', key: 'email' },
          { placeholder: 'GitHub Link', key: 'githubLink' },
          { placeholder: 'Deployed Link (optional)', key: 'deployedLink' },
        ].map(({ placeholder, key }) => (
          <input
            key={key}
            className="w-full border border-gray-200 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-300"
            placeholder={placeholder}
            value={form[key]}
            onChange={e => setForm({ ...form, [key]: e.target.value })}
          />
        ))}

        <select
          className="w-full border border-gray-200 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-300"
          value={form.role}
          onChange={e => setForm({ ...form, role: e.target.value })}
        >
          <option value="frontend">Frontend Development</option>
          <option value="fullstack">Full Stack Development</option>
          <option value="webdev">Web Development</option>
        </select>

        <textarea
          className="w-full border border-gray-200 rounded-lg p-3 mb-6 focus:outline-none focus:ring-2 focus:ring-purple-300"
          placeholder="Message (optional)"
          rows={4}
          value={form.message}
          onChange={e => setForm({ ...form, message: e.target.value })}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
        >
          Submit Application
        </button>
      </div>
    </div>
  )
}