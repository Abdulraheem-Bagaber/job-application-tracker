'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { toast } from 'sonner'
import StatusBadge from '@/components/StatusBadge'
import { format } from 'date-fns'
import { useAuth } from '@/lib/firebase/AuthContext'
import { doc, getDoc, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase/config'
import type { ApplicationStatus, JobType } from '@/types/database.types'

interface Application {
  id: string
  company_name: string
  position_title: string
  job_url: string | null
  status: ApplicationStatus
  salary_min: number | null
  salary_max: number | null
  location: string | null
  job_type: JobType | null
  notes: string | null
  applied_date: string | null
  created_at: any
  updated_at: any
}

export default function ApplicationDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  const [application, setApplication] = useState<Application | null>(null)
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState<any>({})

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login')
    }
  }, [user, authLoading, router])

  useEffect(() => {
    if (user && params.id) {
      fetchApplication()
    }
  }, [user, params.id])

  const fetchApplication = async () => {
    if (!params.id) return

    try {
      const docRef = doc(db, 'applications', params.id as string)
      const docSnap = await getDoc(docRef)

      if (!docSnap.exists()) {
        toast.error('Application not found')
        router.push('/applications')
        return
      }

      const data = { id: docSnap.id, ...docSnap.data() } as Application
      setApplication(data)
      setFormData({
        company_name: data.company_name,
        position_title: data.position_title,
        job_url: data.job_url || '',
        status: data.status,
        salary_min: data.salary_min?.toString() || '',
        salary_max: data.salary_max?.toString() || '',
        location: data.location || '',
        job_type: data.job_type || '',
        notes: data.notes || '',
        applied_date: data.applied_date || '',
      })
      setLoading(false)
    } catch (error) {
      console.error('Error fetching application:', error)
      toast.error('Error loading application')
      setLoading(false)
    }
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!params.id) return
    
    setLoading(true)

    try {
      const docRef = doc(db, 'applications', params.id as string)
      await updateDoc(docRef, {
        company_name: formData.company_name,
        position_title: formData.position_title,
        job_url: formData.job_url || null,
        status: formData.status,
        salary_min: formData.salary_min ? parseInt(formData.salary_min) : null,
        salary_max: formData.salary_max ? parseInt(formData.salary_max) : null,
        location: formData.location || null,
        job_type: formData.job_type || null,
        notes: formData.notes || null,
        applied_date: formData.applied_date || null,
        updated_at: serverTimestamp(),
      })

      toast.success('Application updated successfully!')
      setIsEditing(false)
      fetchApplication()
    } catch (error) {
      console.error('Error updating application:', error)
      toast.error('Failed to update application')
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this application?')) {
      return
    }
    if (!params.id) return

    try {
      const docRef = doc(db, 'applications', params.id as string)
      await deleteDoc(docRef)
      toast.success('Application deleted successfully!')
      router.push('/applications')
    } catch (error) {
      console.error('Error deleting application:', error)
      toast.error('Failed to delete application')
    }
  }

  if (authLoading || loading || !application) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Application Details</h1>
          <div className="flex gap-2">
            {!isEditing && (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                >
                  Edit
                </button>
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 border border-red-300 text-sm font-medium rounded-md text-red-700 hover:bg-red-50"
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>

        {isEditing ? (
          <form onSubmit={handleUpdate} className="bg-white shadow rounded-lg p-6 space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Company Name *</label>
                <input
                  type="text"
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={formData.company_name}
                  onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Position Title *</label>
                <input
                  type="text"
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={formData.position_title}
                  onChange={(e) => setFormData({ ...formData, position_title: e.target.value })}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Job URL</label>
                <input
                  type="url"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={formData.job_url}
                  onChange={(e) => setFormData({ ...formData, job_url: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <select
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as ApplicationStatus })}
                >
                  <option value="wishlist">Wishlist</option>
                  <option value="applied">Applied</option>
                  <option value="interview">Interview</option>
                  <option value="offer">Offer</option>
                  <option value="rejected">Rejected</option>
                  <option value="accepted">Accepted</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Applied Date</label>
                <input
                  type="date"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={formData.applied_date}
                  onChange={(e) => setFormData({ ...formData, applied_date: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Location</label>
                <input
                  type="text"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Job Type</label>
                <select
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={formData.job_type}
                  onChange={(e) => setFormData({ ...formData, job_type: e.target.value as JobType })}
                >
                  <option value="">Select...</option>
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="contract">Contract</option>
                  <option value="internship">Internship</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Salary Min</label>
                <input
                  type="number"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={formData.salary_min}
                  onChange={(e) => setFormData({ ...formData, salary_min: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Salary Max</label>
                <input
                  type="number"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={formData.salary_max}
                  onChange={(e) => setFormData({ ...formData, salary_max: e.target.value })}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Notes</label>
                <textarea
                  rows={4}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>
            </div>

            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        ) : (
          <div className="bg-white shadow rounded-lg p-6 space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-500">Company</label>
                <p className="mt-1 text-lg font-semibold text-gray-900">{application.company_name}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500">Position</label>
                <p className="mt-1 text-lg font-semibold text-gray-900">{application.position_title}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500">Status</label>
                <div className="mt-1">
                  <StatusBadge status={application.status} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500">Applied Date</label>
                <p className="mt-1 text-gray-900">
                  {application.applied_date ? format(new Date(application.applied_date), 'MMM d, yyyy') : 'Not set'}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500">Location</label>
                <p className="mt-1 text-gray-900">{application.location || 'Not specified'}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500">Job Type</label>
                <p className="mt-1 text-gray-900 capitalize">{application.job_type || 'Not specified'}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500">Salary Range</label>
                <p className="mt-1 text-gray-900">
                  {application.salary_min || application.salary_max
                    ? `$${application.salary_min?.toLocaleString() || '?'} - $${application.salary_max?.toLocaleString() || '?'}`
                    : 'Not specified'}
                </p>
              </div>

              {application.job_url && (
                <div>
                  <label className="block text-sm font-medium text-gray-500">Job URL</label>
                  <a
                    href={application.job_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 text-blue-600 hover:text-blue-800 break-all"
                  >
                    View Job Posting →
                  </a>
                </div>
              )}

              {application.notes && (
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-500">Notes</label>
                  <p className="mt-1 text-gray-900 whitespace-pre-wrap">{application.notes}</p>
                </div>
              )}

              {application.created_at && (
                <div className="sm:col-span-2 pt-4 border-t border-gray-200">
                  <label className="block text-sm font-medium text-gray-500">Created</label>
                  <p className="mt-1 text-gray-600 text-sm">
                    {application.created_at.toDate ? 
                      format(application.created_at.toDate(), 'MMM d, yyyy \'at\' h:mm a') :
                      'N/A'
                    }
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
