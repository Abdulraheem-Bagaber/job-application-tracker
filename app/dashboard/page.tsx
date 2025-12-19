'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import StatusBadge from '@/components/StatusBadge'
import { format } from 'date-fns'
import { useAuth } from '@/lib/firebase/AuthContext'
import { collection, query, where, getDocs } from 'firebase/firestore'
import { db } from '@/lib/firebase/config'
import type { ApplicationStatus } from '@/types/database.types'
import { 
  ClipboardList, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  Star, 
  Send,
  ArrowRight,
  Plus
} from 'lucide-react'

interface Application {
  id: string
  company_name: string
  position_title: string
  status: ApplicationStatus
  applied_date: string | null
  created_at: string
}

interface Stats {
  total: number
  wishlist: number
  applied: number
  interview: number
  offer: number
  rejected: number
}

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [applications, setApplications] = useState<Application[]>([])
  const [stats, setStats] = useState<Stats>({
    total: 0,
    wishlist: 0,
    applied: 0,
    interview: 0,
    offer: 0,
    rejected: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login')
    }
  }, [user, authLoading, router])

  useEffect(() => {
    if (user) {
      fetchApplications()
    }
  }, [user])

  const fetchApplications = async () => {
    if (!user) return

    try {
      const q = query(
        collection(db, 'applications'),
        where('user_id', '==', user.uid)
      )
      
      const querySnapshot = await getDocs(q)
      const apps: Application[] = []
      
      querySnapshot.forEach((doc) => {
        apps.push({ id: doc.id, ...doc.data() } as Application)
      })

      // Sort by created_at client-side
      apps.sort((a, b) => {
        const aTime = a.created_at?.seconds || 0
        const bTime = b.created_at?.seconds || 0
        return bTime - aTime
      })

      setApplications(apps)

      const newStats = {
        total: apps.length,
        wishlist: apps.filter(app => app.status === 'wishlist').length,
        applied: apps.filter(app => app.status === 'applied').length,
        interview: apps.filter(app => app.status === 'interview').length,
        offer: apps.filter(app => app.status === 'offer').length,
        rejected: apps.filter(app => app.status === 'rejected').length,
      }
      setStats(newStats)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching applications:', error)
      setLoading(false)
    }
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    )
  }

  if (!user) return null

  const recentApplications = applications.slice(0, 5)

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
            <p className="mt-1 text-sm text-slate-500">Track and manage your job applications</p>
          </div>
          <Link
            href="/applications/new"
            className="mt-4 sm:mt-0 inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            New Application
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-8">
          {/* Total Applications */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-600">Total Applications</p>
                <p className="mt-2 text-3xl font-semibold text-slate-900">{stats.total}</p>
              </div>
              <div className="flex-shrink-0">
                <div className="p-3 bg-slate-100 rounded-lg">
                  <ClipboardList className="w-6 h-6 text-slate-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Interviews */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-600">Interviews</p>
                <p className="mt-2 text-3xl font-semibold text-amber-600">{stats.interview}</p>
              </div>
              <div className="flex-shrink-0">
                <div className="p-3 bg-amber-50 rounded-lg">
                  <Calendar className="w-6 h-6 text-amber-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Offers */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-600">Offers</p>
                <p className="mt-2 text-3xl font-semibold text-emerald-600">{stats.offer}</p>
              </div>
              <div className="flex-shrink-0">
                <div className="p-3 bg-emerald-50 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-emerald-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Wishlist */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-600">Wishlist</p>
                <p className="mt-2 text-3xl font-semibold text-slate-700">{stats.wishlist}</p>
              </div>
              <div className="flex-shrink-0">
                <div className="p-3 bg-slate-100 rounded-lg">
                  <Star className="w-6 h-6 text-slate-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Applied */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-600">Applied</p>
                <p className="mt-2 text-3xl font-semibold text-blue-600">{stats.applied}</p>
              </div>
              <div className="flex-shrink-0">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <Send className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Rejected */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-600">Rejected</p>
                <p className="mt-2 text-3xl font-semibold text-rose-600">{stats.rejected}</p>
              </div>
              <div className="flex-shrink-0">
                <div className="p-3 bg-rose-50 rounded-lg">
                  <XCircle className="w-6 h-6 text-rose-600" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Applications */}
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900">Recent Applications</h2>
            <p className="mt-1 text-sm text-slate-500">Your latest job application submissions</p>
          </div>
          
          {recentApplications.length === 0 ? (
            <div className="p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-full mb-4">
                <ClipboardList className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-sm font-medium text-slate-900 mb-1">No applications yet</h3>
              <p className="text-sm text-slate-500 mb-6">Get started by adding your first job application</p>
              <Link
                href="/applications/new"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Your First Application
              </Link>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Company
                      </th>
                      <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Position
                      </th>
                      <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Applied Date
                      </th>
                      <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200">
                    {recentApplications.map((app) => (
                      <tr key={app.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-slate-900">{app.company_name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-slate-600">{app.position_title}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <StatusBadge status={app.status} />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-slate-600">
                            {app.applied_date ? format(new Date(app.applied_date), 'MMM d, yyyy') : 'N/A'}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <Link 
                            href={`/applications/${app.id}`} 
                            className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium"
                          >
                            View
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
                <Link 
                  href="/applications" 
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  View all applications
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
