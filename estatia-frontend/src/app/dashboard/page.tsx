'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Building2, Users, MessageSquare, TrendingUp, Calendar, Clock, Settings } from 'lucide-react'

import { fetchDashboardStats } from '@/store/slices/dashboard.slice'
import { RootState, AppDispatch } from '@/store'
import { formatDateTime } from '@/lib/utils'

// Fallback static data in case API fails
const fallbackStats = [
  { name: 'Total Properties', value: '24', change: '+4.75%', icon: Building2, color: 'text-blue-600' },
  { name: 'Total Leads', value: '142', change: '+12.2%', icon: Users, color: 'text-green-600' },
  { name: 'Conversations', value: '89', change: '+8.1%', icon: MessageSquare, color: 'text-purple-600' },
  { name: 'Conversion Rate', value: '18.3%', change: '+2.4%', icon: TrendingUp, color: 'text-orange-600' },
]

const fallbackActivity = [
  {
    id: 1,
    type: 'lead',
    description: 'New lead captured from Sarah Johnson',
    timestamp: '2025-07-29T10:30:00Z',
  },
  {
    id: 2,
    type: 'conversation',
    description: 'Chat session started about downtown condos',
    timestamp: '2025-07-29T10:15:00Z',
  },
  {
    id: 3,
    type: 'property',
    description: 'New property listing uploaded: Modern 3BR House',
    timestamp: '2025-07-29T09:45:00Z',
  },
  {
    id: 4,
    type: 'lead',
    description: 'Lead status updated: Mike Davis - Qualified',
    timestamp: '2025-07-29T09:30:00Z',
  },
]

// Type for API stats
interface ApiStats {
  totalProperties?: number
  propertiesChange?: string
  totalLeads?: number
  leadsChange?: string
  totalConversations?: number
  conversationsChange?: string
  conversionRate?: string
  conversionRateChange?: string
}

// Helper function to map API stats to component format
const mapApiStatsToComponentFormat = (apiStats: ApiStats | null) => {
  if (!apiStats) return fallbackStats

  return [
    {
      name: 'Total Properties',
      value: apiStats.totalProperties?.toString() || '0',
      change: apiStats.propertiesChange || '+0%',
      icon: Building2,
      color: 'text-blue-600'
    },
    {
      name: 'Total Leads',
      value: apiStats.totalLeads?.toString() || '0',
      change: apiStats.leadsChange || '+0%',
      icon: Users,
      color: 'text-green-600'
    },
    {
      name: 'Conversations',
      value: apiStats.totalConversations?.toString() || '0',
      change: apiStats.conversationsChange || '+0%',
      icon: MessageSquare,
      color: 'text-purple-600'
    },
    {
      name: 'Conversion Rate',
      value: apiStats.conversionRate || '0%',
      change: apiStats.conversionRateChange || '+0%',
      icon: TrendingUp,
      color: 'text-orange-600'
    },
  ]
}

export default function DashboardPage() {
  const dispatch = useDispatch<AppDispatch>()
  const { 
    stats: dashboardStats, 
    recentActivity: apiRecentActivity,
    weeklyActivity,
    isLoading, 
    error 
  } = useSelector((state: RootState) => state.dashboard)
  const { user } = useSelector((state: RootState) => state.auth)

  useEffect(() => {
    console.log('📊 Fetching dashboard data...')
    dispatch(fetchDashboardStats())
  }, [dispatch])

  // Use API data if available, otherwise fallback to static data
  const stats = mapApiStatsToComponentFormat(dashboardStats)
  const recentActivity = apiRecentActivity || fallbackActivity

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">
          Welcome back, {user?.firstName || 'Admin'}!
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Here&apos;s what&apos;s happening with your real estate chatbot today.
        </p>
        {error && (
          <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
            <p className="text-sm text-yellow-800">
              ⚠️ Some dashboard data may not be current due to API connection issues.
            </p>
          </div>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {stat.name}
                    </dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-gray-900">
                        {stat.value}
                      </div>
                      <div className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                        {stat.change}
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Weekly Activity Chart */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Weekly Activity
            </h3>
            <div className="mt-5 h-64 flex items-center justify-center bg-gray-50 rounded-lg">
              {weeklyActivity && weeklyActivity.length > 0 ? (
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 text-green-500 mx-auto" />
                  <p className="mt-2 text-sm text-gray-700">
                    {weeklyActivity.length} activities this week
                  </p>
                  <p className="text-xs text-gray-500">
                    Chart visualization coming soon
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 text-gray-400 mx-auto" />
                  <p className="mt-2 text-sm text-gray-500">
                    Chart visualization coming soon
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Lead Conversion Funnel
            </h3>
            <div className="mt-5 h-64 flex items-center justify-center bg-gray-50 rounded-lg">
              <div className="text-center">
                <Users className="h-12 w-12 text-gray-400 mx-auto" />
                <p className="mt-2 text-sm text-gray-500">
                  Funnel visualization coming soon
                </p>
                {dashboardStats?.conversionRate && (
                  <p className="text-xs text-gray-600">
                    Current rate: {dashboardStats.conversionRate}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Recent Activity
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Latest updates from your chatbot and lead interactions.
          </p>
        </div>
        <ul className="border-t border-gray-200 divide-y divide-gray-200">
          {recentActivity.map((activity, index) => (
            <li key={activity.id || index} className="px-4 py-4 sm:px-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex-shrink-0 mr-4">
                    {activity.type === 'lead' && (
                      <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                        <Users className="h-4 w-4 text-green-600" />
                      </div>
                    )}
                    {activity.type === 'conversation' && (
                      <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                        <MessageSquare className="h-4 w-4 text-blue-600" />
                      </div>
                    )}
                    {activity.type === 'property' && (
                      <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center">
                        <Building2 className="h-4 w-4 text-purple-600" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="h-4 w-4 mr-1" />
                  {formatDateTime(activity.timestamp)}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Quick Actions
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Common tasks to manage your real estate chatbot.
          </p>
        </div>
        <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <button className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-blue-500 rounded-lg border border-gray-300 hover:border-gray-400">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-blue-50 text-blue-700 ring-4 ring-white">
                  <Building2 className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium">
                  <span className="absolute inset-0" />
                  Upload Properties
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Add new property listings to train your chatbot.
                </p>
              </div>
            </button>

            <button className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-blue-500 rounded-lg border border-gray-300 hover:border-gray-400">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-green-50 text-green-700 ring-4 ring-white">
                  <Users className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium">
                  <span className="absolute inset-0" />
                  View Leads
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Manage and follow up with captured leads.
                </p>
              </div>
            </button>

            <button className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-blue-500 rounded-lg border border-gray-300 hover:border-gray-400">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-purple-50 text-purple-700 ring-4 ring-white">
                  <MessageSquare className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium">
                  <span className="absolute inset-0" />
                  Chat History
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Review conversations and bot performance.
                </p>
              </div>
            </button>

            <button className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-blue-500 rounded-lg border border-gray-300 hover:border-gray-400">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-orange-50 text-orange-700 ring-4 ring-white">
                  <Settings className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium">
                  <span className="absolute inset-0" />
                  Bot Settings
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Configure your chatbot behavior and responses.
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}