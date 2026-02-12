// app/dashboard/analytics/page.tsx
'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/DashboardLayout'
import withAuth from '@/components/hoc/withAuth'
import {
  ChartBarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  EyeIcon,
  UserGroupIcon,
  BuildingOfficeIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline'

interface AnalyticsData {
  period: string
  visitors: number
  leads: number
  conversions: number
  properties: number
  chatSessions: number
  revenue: number
}

const mockAnalyticsData: AnalyticsData[] = [
  { period: 'Jan', visitors: 1200, leads: 45, conversions: 12, properties: 8, chatSessions: 340, revenue: 125000 },
  { period: 'Feb', visitors: 1400, leads: 52, conversions: 15, properties: 12, chatSessions: 420, revenue: 180000 },
  { period: 'Mar', visitors: 1100, leads: 38, conversions: 9, properties: 6, chatSessions: 290, revenue: 95000 },
  { period: 'Apr', visitors: 1600, leads: 61, conversions: 18, properties: 15, chatSessions: 580, revenue: 225000 },
  { period: 'May', visitors: 1800, leads: 72, conversions: 22, properties: 18, chatSessions: 650, revenue: 280000 },
  { period: 'Jun', visitors: 2000, leads: 85, conversions: 28, properties: 22, chatSessions: 720, revenue: 340000 }
]

const AnalyticsPage = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d' | '1y'>('30d')
  
  const currentMonth = mockAnalyticsData[mockAnalyticsData.length - 1]
  const previousMonth = mockAnalyticsData[mockAnalyticsData.length - 2]

  const calculateChange = (current: number, previous: number) => {
    return ((current - previous) / previous * 100).toFixed(1)
  }

  const getChangeIcon = (current: number, previous: number) => {
    return current > previous ? ArrowTrendingUpIcon : ArrowTrendingDownIcon
  }

  const getChangeColor = (current: number, previous: number) => {
    return current > previous ? 'text-green-600' : 'text-red-600'
  }

  const metrics = [
    {
      name: 'Total Visitors',
      value: currentMonth.visitors.toLocaleString(),
      change: calculateChange(currentMonth.visitors, previousMonth.visitors),
      icon: EyeIcon,
      current: currentMonth.visitors,
      previous: previousMonth.visitors
    },
    {
      name: 'Generated Leads',
      value: currentMonth.leads.toString(),
      change: calculateChange(currentMonth.leads, previousMonth.leads),
      icon: UserGroupIcon,
      current: currentMonth.leads,
      previous: previousMonth.leads
    },
    {
      name: 'Conversions',
      value: currentMonth.conversions.toString(),
      change: calculateChange(currentMonth.conversions, previousMonth.conversions),
      icon: BuildingOfficeIcon,
      current: currentMonth.conversions,
      previous: previousMonth.conversions
    },
    {
      name: 'Chat Sessions',
      value: currentMonth.chatSessions.toLocaleString(),
      change: calculateChange(currentMonth.chatSessions, previousMonth.chatSessions),
      icon: ChatBubbleLeftRightIcon,
      current: currentMonth.chatSessions,
      previous: previousMonth.chatSessions
    }
  ]

  const topProperties = [
    { name: 'Modern Villa in Beverly Hills', views: 1250, leads: 18, conversions: 3 },
    { name: 'Downtown Luxury Condo', views: 980, leads: 14, conversions: 2 },
    { name: 'Beach House Malibu', views: 850, leads: 12, conversions: 4 },
    { name: 'Family Home in Suburbs', views: 720, leads: 9, conversions: 1 },
    { name: 'Penthouse Downtown', views: 650, leads: 8, conversions: 2 }
  ]

  const leadSources = [
    { name: 'Chat Widget', value: 45, percentage: 52.9 },
    { name: 'Contact Form', value: 23, percentage: 27.1 },
    { name: 'Social Media', value: 12, percentage: 14.1 },
    { name: 'Referrals', value: 5, percentage: 5.9 }
  ]

  return (
    <DashboardLayout>
      <div className="mb-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Analytics</h1>
            <p className="mt-1 text-sm text-gray-600">
              Track your performance and gain insights into your business
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value as '7d' | '30d' | '90d' | '1y')}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {metrics.map((metric) => {
          const Icon = metric.icon
          const ChangeIcon = getChangeIcon(metric.current, metric.previous)
          const changeColor = getChangeColor(metric.current, metric.previous)
          
          return (
            <div key={metric.name} className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Icon className="h-6 w-6 text-gray-400" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {metric.name}
                      </dt>
                      <dd className="flex items-baseline">
                        <div className="text-2xl font-semibold text-gray-900">
                          {metric.value}
                        </div>
                        <div className={`ml-2 flex items-baseline text-sm font-semibold ${changeColor}`}>
                          <ChangeIcon className="self-center flex-shrink-0 h-4 w-4" />
                          <span className="ml-1">{metric.change}%</span>
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Visitors Chart */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
              Website Traffic
            </h3>
            <div className="h-64 bg-gray-50 rounded-md flex items-center justify-center">
              <div className="text-center">
                <ChartBarIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">Traffic Chart</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Chart component integration needed
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Conversions Chart */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
              Conversion Funnel
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Website Visitors</span>
                <span className="text-sm font-medium">{currentMonth.visitors.toLocaleString()}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '100%' }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Chat Interactions</span>
                <span className="text-sm font-medium">{currentMonth.chatSessions}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${(currentMonth.chatSessions / currentMonth.visitors * 100)}%` }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Generated Leads</span>
                <span className="text-sm font-medium">{currentMonth.leads}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-400 h-2 rounded-full" style={{ width: `${(currentMonth.leads / currentMonth.visitors * 100)}%` }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Conversions</span>
                <span className="text-sm font-medium">{currentMonth.conversions}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-300 h-2 rounded-full" style={{ width: `${(currentMonth.conversions / currentMonth.visitors * 100)}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Properties */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
              Top Performing Properties
            </h3>
            <div className="overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Property
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Views
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Leads
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Sales
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {topProperties.map((property, index) => (
                    <tr key={index}>
                      <td className="px-3 py-4 text-sm text-gray-500">
                        {property.conversions}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Lead Sources */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
              Lead Sources
            </h3>
            <div className="space-y-4">
              {leadSources.map((source, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 w-2 h-2 rounded-full bg-blue-600 mr-3"></div>
                    <span className="text-sm text-gray-900">{source.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">{source.value} leads</span>
                    <span className="text-sm font-medium text-gray-900">{source.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <div className="flex rounded-lg overflow-hidden h-2">
                {leadSources.map((source, index) => (
                  <div
                    key={index}
                    className="bg-blue-600"
                    style={{ 
                      width: `${source.percentage}%`,
                      backgroundColor: `hsl(${220 + index * 20}, 70%, ${60 - index * 5}%)`
                    }}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Overview */}
      <div className="mt-8 bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Revenue Overview
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                ${currentMonth.revenue.toLocaleString()}
              </div>
              <div className="text-sm text-gray-500">This Month</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                ${mockAnalyticsData.reduce((sum, month) => sum + month.revenue, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-500">Total Revenue</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                ${Math.round(currentMonth.revenue / currentMonth.conversions).toLocaleString()}
              </div>
              <div className="text-sm text-gray-500">Avg. Deal Size</div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default withAuth(AnalyticsPage)