'use client'

import { use, useEffect, useState } from 'react'
import Link from 'next/link'
import { useDispatch, useSelector } from 'react-redux'
import { fetchReviews, fetchReviewStats } from '@/store/slices/reviews.slice'
import { RootState, AppDispatch } from '@/store'
import { ReviewsList } from '@/components/reviews/ReviewsList'
import { VerificationBadge } from '@/components/verification/VerificationBadge'
import { StarRating, AverageRatingDisplay } from '@/components/ui/StarRating'
import { SAMPLE_PROPERTIES, formatNaira, generateWhatsAppLink, generateCallLink } from '@/lib/data/nigeria'
import { cn } from '@/lib/utils'
import {
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Building2,
  Home,
  Calendar,
  Bed,
  Bath,
  Heart,
  Share2,
  Loader2
} from 'lucide-react'

// Sample agent data
const SAMPLE_AGENT = {
  id: 'agent-1',
  name: 'Chidi Okonkwo',
  email: 'chidi@primerealty.ng',
  phone: '08012345678',
  whatsapp: '08012345678',
  photo: null,
  company: 'Prime Realty Ltd',
  location: 'Lekki, Lagos',
  bio: 'With over 10 years of experience in the Nigerian real estate market, I specialize in luxury properties in Lagos and Abuja. My commitment is to help you find your dream home or investment property with transparency and professionalism.',
  verificationStatus: 'verified' as const,
  memberSince: '2020-03-15',
  totalListings: 45,
  activeListings: 12,
  totalSales: 120,
  responseTime: '< 1 hour'
}

export default function AgentProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const dispatch = useDispatch<AppDispatch>()
  const { stats } = useSelector((state: RootState) => state.reviews)

  const [activeTab, setActiveTab] = useState<'listings' | 'reviews'>('listings')

  // Use sample agent for now
  const agent = SAMPLE_AGENT

  // Get agent's listings from sample properties
  const agentListings = SAMPLE_PROPERTIES.filter((p) => p.agentId === id)

  useEffect(() => {
    dispatch(fetchReviewStats({ targetType: 'agent', targetId: id }))
  }, [dispatch, id])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              href="/agents"
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="hidden sm:inline">Back to Agents</span>
            </Link>
            <div className="flex items-center gap-3">
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                <Share2 className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-gray-100">
                <Heart className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Agent Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="text-center">
                {/* Avatar */}
                {agent.photo ? (
                  <img
                    src={agent.photo}
                    alt={agent.name}
                    className="h-24 w-24 rounded-full mx-auto object-cover"
                  />
                ) : (
                  <div className="h-24 w-24 rounded-full bg-blue-100 flex items-center justify-center mx-auto">
                    <span className="text-3xl font-semibold text-blue-600">
                      {agent.name.charAt(0)}
                    </span>
                  </div>
                )}

                {/* Name and Verification */}
                <div className="mt-4">
                  <h1 className="text-xl font-bold text-gray-900">{agent.name}</h1>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <VerificationBadge status={agent.verificationStatus} size="sm" />
                  </div>
                </div>

                {/* Rating */}
                {stats && (
                  <div className="mt-4 flex items-center justify-center gap-2">
                    <StarRating rating={stats.averageRating} readOnly size="sm" />
                    <span className="text-sm text-gray-600">
                      ({stats.totalReviews} reviews)
                    </span>
                  </div>
                )}

                {/* Company */}
                {agent.company && (
                  <div className="flex items-center justify-center gap-2 mt-3 text-gray-600">
                    <Building2 className="h-4 w-4" />
                    <span className="text-sm">{agent.company}</span>
                  </div>
                )}

                {/* Location */}
                <div className="flex items-center justify-center gap-2 mt-2 text-gray-500">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">{agent.location}</span>
                </div>
              </div>

              {/* Contact Buttons */}
              <div className="mt-6 space-y-3">
                <a
                  href={generateCallLink(agent.phone)}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
                >
                  <Phone className="h-5 w-5" />
                  Call Agent
                </a>
                <a
                  href={generateWhatsAppLink(agent.whatsapp || agent.phone, `Hi ${agent.name}, I found your profile on Estatia.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </a>
                <a
                  href={`mailto:${agent.email}`}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                >
                  <Mail className="h-5 w-5" />
                  Send Email
                </a>
              </div>
            </div>

            {/* Stats Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Statistics</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-gray-50 rounded-xl">
                  <p className="text-2xl font-bold text-blue-600">{agent.activeListings}</p>
                  <p className="text-xs text-gray-500">Active Listings</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-xl">
                  <p className="text-2xl font-bold text-green-600">{agent.totalSales}</p>
                  <p className="text-xs text-gray-500">Properties Sold</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-xl">
                  <p className="text-sm font-semibold text-gray-900">{agent.responseTime}</p>
                  <p className="text-xs text-gray-500">Response Time</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-xl">
                  <p className="text-sm font-semibold text-gray-900">
                    {new Date(agent.memberSince).getFullYear()}
                  </p>
                  <p className="text-xs text-gray-500">Member Since</p>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-3">About</h3>
              <p className="text-sm text-gray-600">{agent.bio}</p>
            </div>
          </div>

          {/* Right Column - Listings & Reviews */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="bg-white rounded-t-2xl border border-b-0 border-gray-100">
              <div className="flex">
                <button
                  onClick={() => setActiveTab('listings')}
                  className={cn(
                    'flex-1 px-6 py-4 text-sm font-medium transition-colors',
                    activeTab === 'listings'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-500 hover:text-gray-700'
                  )}
                >
                  Listings ({agentListings.length})
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={cn(
                    'flex-1 px-6 py-4 text-sm font-medium transition-colors',
                    activeTab === 'reviews'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-500 hover:text-gray-700'
                  )}
                >
                  Reviews ({stats?.totalReviews || 0})
                </button>
              </div>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-b-2xl shadow-sm border border-t-0 border-gray-100 p-6">
              {activeTab === 'listings' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {agentListings.length > 0 ? (
                    agentListings.map((property) => (
                      <Link
                        key={property.id}
                        href={`/properties/${property.id}`}
                        className="group bg-gray-50 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
                      >
                        <div className="aspect-[4/3] overflow-hidden">
                          <img
                            src={property.images[0]}
                            alt={property.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-4">
                          <h4 className="font-medium text-gray-900 line-clamp-1 group-hover:text-blue-600">
                            {property.title}
                          </h4>
                          <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                            <MapPin className="h-3 w-3" />
                            <span>{property.area}, {property.state}</span>
                          </div>
                          <div className="flex items-center gap-3 mt-2 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Bed className="h-3 w-3" />
                              {property.bedrooms}
                            </span>
                            <span className="flex items-center gap-1">
                              <Bath className="h-3 w-3" />
                              {property.bathrooms}
                            </span>
                          </div>
                          <p className="text-blue-600 font-bold mt-2">
                            {formatNaira(property.price)}
                          </p>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <div className="col-span-2 text-center py-12">
                      <Home className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">No active listings</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'reviews' && (
                <ReviewsList targetType="agent" targetId={id} />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
