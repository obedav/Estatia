'use client'

import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '@/store'
import {
  MessageSquare as ChatBubbleLeftRightIcon,
  Search as MagnifyingGlassIcon,
  Filter as FunnelIcon,
  Eye as EyeIcon,
  Clock,
  User,
  Bot
} from 'lucide-react'
import { formatDateTime } from '@/lib/utils'

interface Conversation {
  id: string
  userId: string
  userName: string
  userEmail: string
  startedAt: string
  lastMessageAt: string
  messageCount: number
  status: 'active' | 'ended'
  leadCaptured: boolean
  lastMessage: string
}

const mockConversations: Conversation[] = [
  {
    id: '1',
    userId: 'user_123',
    userName: 'Sarah Johnson',
    userEmail: 'sarah.j@email.com',
    startedAt: '2025-07-29T10:30:00Z',
    lastMessageAt: '2025-07-29T10:45:00Z',
    messageCount: 12,
    status: 'ended',
    leadCaptured: true,
    lastMessage: "Thank you! I'd like to schedule a viewing for the downtown condo."
  },
  {
    id: '2',
    userId: 'user_456',
    userName: 'Mike Davis',
    userEmail: 'mike.davis@email.com',
    startedAt: '2025-07-29T09:15:00Z',
    lastMessageAt: '2025-07-29T09:30:00Z',
    messageCount: 8,
    status: 'ended',
    leadCaptured: false,
    lastMessage: "What's the price range for 3-bedroom houses in Beverly Hills?"
  },
  {
    id: '3',
    userId: 'user_789',
    userName: 'Emily Chen',
    userEmail: 'emily.chen@email.com',
    startedAt: '2025-07-29T08:45:00Z',
    lastMessageAt: '2025-07-29T11:20:00Z',
    messageCount: 25,
    status: 'active',
    leadCaptured: true,
    lastMessage: "I'm very interested in the Malibu beach house. Can we discuss financing options?"
  },
  {
    id: '4',
    userId: 'user_101',
    userName: 'Anonymous User',
    userEmail: '',
    startedAt: '2025-07-29T07:30:00Z',
    lastMessageAt: '2025-07-29T07:35:00Z',
    messageCount: 3,
    status: 'ended',
    leadCaptured: false,
    lastMessage: "Hello, I'm looking for apartments under $800k."
  }
]

const getStatusColor = (status: string, leadCaptured: boolean) => {
  if (leadCaptured) return 'bg-green-100 text-green-800'
  if (status === 'active') return 'bg-blue-100 text-blue-800'
  return 'bg-gray-100 text-gray-800'
}

const getStatusText = (status: string, leadCaptured: boolean) => {
  if (leadCaptured) return 'Lead Captured'
  if (status === 'active') return 'Active'
  return 'Ended'
}

export default function ConversationsPage() {
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [filterLead, setFilterLead] = useState<string>('all')

  const filteredConversations = conversations.filter(conversation => {
    const matchesSearch = 
      conversation.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conversation.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conversation.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === 'all' || conversation.status === filterStatus
    const matchesLead = filterLead === 'all' || 
      (filterLead === 'captured' && conversation.leadCaptured) ||
      (filterLead === 'not_captured' && !conversation.leadCaptured)
    
    return matchesSearch && matchesStatus && matchesLead
  })

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Conversations</h1>
          <p className="mt-1 text-sm text-gray-600">
            View and analyze chatbot conversations with potential clients
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <div className="flex space-x-3">
            <button
              type="button"
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Export Data
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ChatBubbleLeftRightIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Total Conversations
                  </dt>
                  <dd className="text-2xl font-semibold text-gray-900">
                    {conversations.length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <User className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Leads Captured
                  </dt>
                  <dd className="text-2xl font-semibold text-gray-900">
                    {conversations.filter(c => c.leadCaptured).length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Clock className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Active Chats
                  </dt>
                  <dd className="text-2xl font-semibold text-gray-900">
                    {conversations.filter(c => c.status === 'active').length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Bot className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Conversion Rate
                  </dt>
                  <dd className="text-2xl font-semibold text-gray-900">
                    {Math.round((conversations.filter(c => c.leadCaptured).length / conversations.length) * 100)}%
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            {/* Search */}
            <div className="sm:col-span-2">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search conversations..."
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Status Filter */}
            <div>
              <select
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="ended">Ended</option>
              </select>
            </div>

            {/* Lead Filter */}
            <div>
              <select
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                value={filterLead}
                onChange={(e) => setFilterLead(e.target.value)}
              >
                <option value="all">All Leads</option>
                <option value="captured">Lead Captured</option>
                <option value="not_captured">No Lead</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Conversations List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {filteredConversations.map((conversation) => (
            <li key={conversation.id}>
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 mr-4">
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <User className="h-5 w-5 text-blue-600" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {conversation.userName}
                        </p>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(conversation.status, conversation.leadCaptured)}`}>
                          {getStatusText(conversation.status, conversation.leadCaptured)}
                        </span>
                      </div>
                      <div className="mt-1">
                        <p className="text-sm text-gray-500">
                          {conversation.userEmail || 'No email provided'}
                        </p>
                      </div>
                      <div className="mt-2">
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {conversation.lastMessage}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-500">
                        {conversation.messageCount} messages
                      </p>
                      <p className="text-xs text-gray-400">
                        {formatDateTime(conversation.lastMessageAt)}
                      </p>
                    </div>
                    <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                      <EyeIcon className="h-4 w-4 mr-1" />
                      View
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Empty State */}
      {filteredConversations.length === 0 && (
        <div className="text-center py-12">
          <ChatBubbleLeftRightIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No conversations found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}
    </div>
  )
}