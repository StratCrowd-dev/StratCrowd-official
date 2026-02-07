'use client'

import { useEffect, useState } from 'react'
import { ContactFormEntry, Tag } from '@/lib/supabase'

export default function AdminPage() {
  const [submissions, setSubmissions] = useState<ContactFormEntry[]>([])
  const [tags, setTags] = useState<Tag[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedSubmission, setSelectedSubmission] = useState<ContactFormEntry | null>(null)
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [newTagName, setNewTagName] = useState('')
  const [newTagColor, setNewTagColor] = useState('#3b82f6')
  const [showNewTagForm, setShowNewTagForm] = useState(false)
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  useEffect(() => {
    fetchData()
  }, [statusFilter])

  const fetchData = async () => {
    try {
      const [submissionsRes, tagsRes] = await Promise.all([
        fetch(`/api/admin/submissions${statusFilter !== 'all' ? `?status=${statusFilter}` : ''}`),
        fetch('/api/admin/tags')
      ])

      if (submissionsRes.ok && tagsRes.ok) {
        const submissionsData = await submissionsRes.json()
        const tagsData = await tagsRes.json()
        setSubmissions(submissionsData.data || [])
        setTags(tagsData.data || [])
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdatingId(id)
    try {
      const response = await fetch('/api/admin/submissions', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus })
      })

      if (response.ok) {
        setSubmissions(prev => prev.map(s =>
          s.id === id ? { ...s, status: newStatus as any } : s
        ))
      }
    } catch (error) {
      console.error('Error updating status:', error)
    } finally {
      setUpdatingId(null)
    }
  }

  const handleTagsChange = async (id: string, newTags: string[]) => {
    setUpdatingId(id)
    try {
      const response = await fetch('/api/admin/submissions', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, tags: newTags })
      })

      if (response.ok) {
        setSubmissions(prev => prev.map(s =>
          s.id === id ? { ...s, tags: newTags } : s
        ))
      }
    } catch (error) {
      console.error('Error updating tags:', error)
    } finally {
      setUpdatingId(null)
    }
  }

  const handleNotesChange = async (id: string, notes: string) => {
    setUpdatingId(id)
    try {
      const response = await fetch('/api/admin/submissions', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, notes })
      })

      if (response.ok) {
        setSubmissions(prev => prev.map(s =>
          s.id === id ? { ...s, notes } : s
        ))
      }
    } catch (error) {
      console.error('Error updating notes:', error)
    } finally {
      setUpdatingId(null)
    }
  }

  const handleCreateTag = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTagName.trim()) return

    try {
      const response = await fetch('/api/admin/tags', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newTagName, color: newTagColor })
      })

      if (response.ok) {
        const data = await response.json()
        setTags([...tags, data.data[0]])
        setNewTagName('')
        setShowNewTagForm(false)
      }
    } catch (error) {
      console.error('Error creating tag:', error)
    }
  }

  const toggleTag = (submissionId: string, tagId: string) => {
    const submission = submissions.find(s => s.id === submissionId)
    if (!submission) return

    const currentTags = submission.tags || []
    const tag = tags.find(t => t.id === tagId)
    if (!tag) return

    const newTags = currentTags.includes(tag.id)
      ? currentTags.filter(t => t !== tag.id)
      : [...currentTags, tag.id]

    handleTagsChange(submissionId, newTags)
  }

  const statusColors: Record<string, string> = {
    'new': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    'contacted': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    'in-progress': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    'converted': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    'closed': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
  }

  const stats = {
    total: submissions.length,
    new: submissions.filter(s => s.status === 'new').length,
    contacted: submissions.filter(s => s.status === 'contacted').length,
    converted: submissions.filter(s => s.status === 'converted').length
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-300 mt-1">Manage contact form submissions</p>
          </div>
          <button
            onClick={() => fetchData()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stats.total}</div>
            <div className="text-gray-600 dark:text-gray-300 text-sm mt-1">Total Submissions</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stats.new}</div>
            <div className="text-gray-600 dark:text-gray-300 text-sm mt-1">New Leads</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{stats.contacted}</div>
            <div className="text-gray-600 dark:text-gray-300 text-sm mt-1">Contacted</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400">{stats.converted}</div>
            <div className="text-gray-600 dark:text-gray-300 text-sm mt-1">Converted</div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg mb-8 p-4">
          <div className="flex flex-wrap gap-4 items-center">
            <label className="text-gray-700 dark:text-gray-300 font-medium">Filter by Status:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="in-progress">In Progress</option>
              <option value="converted">Converted</option>
              <option value="closed">Closed</option>
            </select>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    Contact Info
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    Business & Budget
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    Tags
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {submissions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                      No submissions found
                    </td>
                  </tr>
                ) : (
                  submissions.map((submission) => (
                    <tr key={submission.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">{submission.name}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{submission.email}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{submission.phone}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                            {new Date(submission.created_at).toLocaleDateString()}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-gray-900 dark:text-white font-medium">{submission.business}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Budget: {submission.budget}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400 truncate max-w-xs" title={submission.goal}>
                            {submission.goal}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={submission.status}
                          onChange={(e) => handleStatusChange(submission.id, e.target.value)}
                          disabled={updatingId === submission.id}
                          className={`px-3 py-1 rounded-full text-sm font-medium border-0 cursor-pointer focus:ring-2 focus:ring-blue-500 ${
                            statusColors[submission.status]
                          } ${updatingId === submission.id ? 'opacity-50' : ''}`}
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="in-progress">In Progress</option>
                          <option value="converted">Converted</option>
                          <option value="closed">Closed</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2 mb-2">
                          {(submission.tags || []).map((tagId) => {
                            const tag = tags.find(t => t.id === tagId)
                            if (!tag) return null
                            return (
                              <span
                                key={tagId}
                                className="px-2 py-1 rounded-full text-xs font-medium text-white"
                                style={{ backgroundColor: tag.color }}
                              >
                                {tag.name}
                              </span>
                            )
                          })}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {tags.map((tag) => (
                            <button
                              key={tag.id}
                              onClick={() => toggleTag(submission.id, tag.id)}
                              className={`px-2 py-1 rounded-full text-xs font-medium transition-colors ${
                                (submission.tags || []).includes(tag.id)
                                  ? 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                                  : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                              }`}
                              style={{
                                ...(submission.tags?.includes(tag.id) ? {} : { borderColor: tag.color, borderWidth: '1px', borderStyle: 'solid' })
                              }}
                            >
                              {tag.name}
                            </button>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => setSelectedSubmission(submission)}
                          className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Manage Tags</h2>
            <button
              onClick={() => setShowNewTagForm(!showNewTagForm)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {showNewTagForm ? 'Cancel' : '+ New Tag'}
            </button>
          </div>

          {showNewTagForm && (
            <form onSubmit={handleCreateTag} className="mb-4 flex gap-4 items-end">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tag Name</label>
                <input
                  type="text"
                  value={newTagName}
                  onChange={(e) => setNewTagName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Hot Lead"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Color</label>
                <input
                  type="color"
                  value={newTagColor}
                  onChange={(e) => setNewTagColor(e.target.value)}
                  className="h-10 w-16 rounded border border-gray-300 dark:border-gray-600 cursor-pointer"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Create
              </button>
            </form>
          )}

          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag.id}
                className="px-3 py-1 rounded-full text-sm font-medium text-white"
                style={{ backgroundColor: tag.color }}
              >
                {tag.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {selectedSubmission && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedSubmission(null)}>
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Submission Details</h2>
              <button
                onClick={() => setSelectedSubmission(null)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                <p className="text-gray-900 dark:text-white">{selectedSubmission.name}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                  <p className="text-gray-900 dark:text-white">{selectedSubmission.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Phone</label>
                  <p className="text-gray-900 dark:text-white">{selectedSubmission.phone}</p>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Business</label>
                <p className="text-gray-900 dark:text-white">{selectedSubmission.business}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Budget</label>
                <p className="text-gray-900 dark:text-white">{selectedSubmission.budget}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Goal</label>
                <p className="text-gray-900 dark:text-white">{selectedSubmission.goal}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Notes</label>
                <textarea
                  value={selectedSubmission.notes || ''}
                  onChange={(e) => {
                    setSelectedSubmission({ ...selectedSubmission, notes: e.target.value })
                    handleNotesChange(selectedSubmission.id, e.target.value)
                  }}
                  className="w-full mt-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  rows={4}
                  placeholder="Add notes..."
                />
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Submitted on: {new Date(selectedSubmission.created_at).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
