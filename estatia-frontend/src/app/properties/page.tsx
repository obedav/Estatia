'use client'

import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import {
  Search,
  MapPin,
  Home,
  Building2,
  ChevronDown,
  SlidersHorizontal,
  X,
  Grid3X3,
  List,
  BadgeCheck,
  MessageCircle,
  Heart,
  Phone,
  Map,
  ArrowUpDown
} from 'lucide-react'
import {
  NIGERIAN_STATES,
  PROPERTY_TYPES,
  LISTING_TYPES,
  BEDROOM_OPTIONS,
  RENT_PRICE_RANGES,
  SALE_PRICE_RANGES,
  SAMPLE_PROPERTIES,
  formatNaira,
  generateWhatsAppLink,
  generateCallLink,
  type NigerianProperty
} from '@/lib/data/nigeria'
import PropertyModal from '@/components/ui/PropertyModal'

// Property Card Component
function PropertyCard({ property, onSelect }: { property: NigerianProperty; onSelect: (property: NigerianProperty) => void }) {
  const [saved, setSaved] = useState(false)

  return (
    <div
      onClick={() => onSelect(property)}
      className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            property.listingType === 'rent' ? 'bg-blue-600 text-white' :
            property.listingType === 'sale' ? 'bg-blue-600 text-white' :
            'bg-purple-600 text-white'
          }`}>
            {property.listingType === 'rent' ? 'For Rent' :
             property.listingType === 'sale' ? 'For Sale' : 'Short Let'}
          </span>
          {property.isFeatured && (
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-yellow-500 text-white">
              Featured
            </span>
          )}
        </div>

        {/* Save Button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            setSaved(!saved)
          }}
          className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${
            saved ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-600 hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
        </button>

        {/* Verified Badge */}
        {property.isVerifiedAgent && (
          <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
            <BadgeCheck className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-medium text-blue-700">Verified</span>
          </div>
        )}

        {/* Image Count */}
        <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded">
          1/{property.images.length}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Price */}
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-xl font-bold text-gray-900">
            {formatNaira(property.price)}
          </span>
          <span className="text-sm text-gray-500">
            {property.listingType === 'rent' ? '/year' :
             property.listingType === 'shortlet' ? '/night' : ''}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{property.address}, {property.area}</span>
        </div>

        {/* Property Details */}
        <div className="flex items-center gap-3 text-sm text-gray-600 mb-4 flex-wrap">
          {property.bedrooms > 0 && (
            <span className="flex items-center gap-1">
              <span className="font-medium">{property.bedrooms}</span> Beds
            </span>
          )}
          {property.bathrooms > 0 && (
            <span className="flex items-center gap-1">
              <span className="font-medium">{property.bathrooms}</span> Baths
            </span>
          )}
          {property.toilets > 0 && (
            <span className="flex items-center gap-1">
              <span className="font-medium">{property.toilets}</span> Toilets
            </span>
          )}
          {property.squareMeters && (
            <span className="flex items-center gap-1">
              <span className="font-medium">{property.squareMeters}</span> sqm
            </span>
          )}
        </div>

        {/* Features Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {property.features.slice(0, 3).map((feature) => (
            <span key={feature} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
              {feature.replace(/-/g, ' ')}
            </span>
          ))}
          {property.features.length > 3 && (
            <span className="bg-gray-100 text-gray-500 text-xs px-2 py-1 rounded">
              +{property.features.length - 3} more
            </span>
          )}
        </div>

        {/* Agent & Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-blue-700">
                {property.agentName.charAt(0)}
              </span>
            </div>
            <div className="text-xs">
              <p className="font-medium text-gray-900 line-clamp-1">{property.agentName}</p>
              {property.companyName && (
                <p className="text-gray-500 line-clamp-1">{property.companyName}</p>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                window.location.href = generateCallLink(property.agentPhone)
              }}
              className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
            >
              <Phone className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                window.open(generateWhatsAppLink(property.agentPhone, property.title), '_blank', 'noopener,noreferrer')
              }}
              className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Filter Sidebar Component
function FilterSidebar({
  filters,
  setFilters,
  onClose,
  isMobile = false
}: {
  filters: any
  setFilters: (filters: any) => void
  onClose?: () => void
  isMobile?: boolean
}) {
  const priceRanges = filters.listingType === 'sale' ? SALE_PRICE_RANGES : RENT_PRICE_RANGES

  // Count active filters
  const activeFilterCount = [
    filters.propertyType,
    filters.state,
    filters.area,
    filters.bedrooms,
    filters.priceRange,
    filters.verifiedOnly
  ].filter(Boolean).length

  return (
    <div className={`${isMobile ? 'p-4' : ''}`}>
      {isMobile && (
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold">Filters</h2>
            {activeFilterCount > 0 && (
              <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {activeFilterCount}
              </span>
            )}
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      <div className="space-y-6">
        {/* Listing Type - Large Visual Buttons */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-3">Listing Type</label>
          <div className="grid grid-cols-3 gap-2">
            {LISTING_TYPES.map((type) => {
              const isSelected = filters.listingType === type.id
              return (
                <button
                  key={type.id}
                  onClick={() => setFilters({ ...filters, listingType: type.id })}
                  className={`relative py-3 px-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isSelected
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/30 scale-[1.02]'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-transparent hover:border-gray-300'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-white rounded-full flex items-center justify-center">
                      <svg className="w-2.5 h-2.5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </span>
                  )}
                  {type.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Property Type - Enhanced Select */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-3">Property Type</label>
          <div className="relative">
            <select
              value={filters.propertyType}
              onChange={(e) => setFilters({ ...filters, propertyType: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl appearance-none cursor-pointer transition-all duration-200 ${
                filters.propertyType
                  ? 'bg-blue-50 border-2 border-blue-500 text-blue-900 font-medium'
                  : 'bg-gray-50 border-2 border-gray-200 text-gray-700 hover:border-gray-300'
              } focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500`}
            >
              <option value="">All Types</option>
              {PROPERTY_TYPES.map((type) => (
                <option key={type.id} value={type.id}>{type.label}</option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              {filters.propertyType ? (
                <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-400" />
              )}
            </div>
          </div>
        </div>

        {/* State - Enhanced Select */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-3">State</label>
          <div className="relative">
            <select
              value={filters.state}
              onChange={(e) => setFilters({ ...filters, state: e.target.value, area: '' })}
              className={`w-full px-4 py-3 rounded-xl appearance-none cursor-pointer transition-all duration-200 ${
                filters.state
                  ? 'bg-blue-50 border-2 border-blue-500 text-blue-900 font-medium'
                  : 'bg-gray-50 border-2 border-gray-200 text-gray-700 hover:border-gray-300'
              } focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500`}
            >
              <option value="">All States</option>
              {NIGERIAN_STATES.map((state) => (
                <option key={state.code} value={state.name}>{state.name}</option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              {filters.state ? (
                <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-400" />
              )}
            </div>
          </div>
        </div>

        {/* Area - Enhanced Select (only shows when state is selected) */}
        {filters.state && (
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-3">Area</label>
            <div className="relative">
              <select
                value={filters.area}
                onChange={(e) => setFilters({ ...filters, area: e.target.value })}
                className={`w-full px-4 py-3 rounded-xl appearance-none cursor-pointer transition-all duration-200 ${
                  filters.area
                    ? 'bg-blue-50 border-2 border-blue-500 text-blue-900 font-medium'
                    : 'bg-gray-50 border-2 border-gray-200 text-gray-700 hover:border-gray-300'
                } focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500`}
              >
                <option value="">All Areas</option>
                {NIGERIAN_STATES.find(s => s.name === filters.state)?.areas.map((area) => (
                  <option key={area.name} value={area.name}>{area.name}</option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                {filters.area ? (
                  <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </div>
            </div>
          </div>
        )}

        {/* Bedrooms - Enhanced Select */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-3">Bedrooms</label>
          <div className="relative">
            <select
              value={filters.bedrooms}
              onChange={(e) => setFilters({ ...filters, bedrooms: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl appearance-none cursor-pointer transition-all duration-200 ${
                filters.bedrooms
                  ? 'bg-blue-50 border-2 border-blue-500 text-blue-900 font-medium'
                  : 'bg-gray-50 border-2 border-gray-200 text-gray-700 hover:border-gray-300'
              } focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500`}
            >
              <option value="">Any</option>
              {BEDROOM_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              {filters.bedrooms ? (
                <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-400" />
              )}
            </div>
          </div>
        </div>

        {/* Price Range - Enhanced Select */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-3">Price Range</label>
          <div className="relative">
            <select
              value={filters.priceRange}
              onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl appearance-none cursor-pointer transition-all duration-200 ${
                filters.priceRange
                  ? 'bg-blue-50 border-2 border-blue-500 text-blue-900 font-medium'
                  : 'bg-gray-50 border-2 border-gray-200 text-gray-700 hover:border-gray-300'
              } focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500`}
            >
              <option value="">Any Price</option>
              {priceRanges.map((range, i) => (
                <option key={i} value={`${range.min}-${range.max}`}>{range.label}</option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              {filters.priceRange ? (
                <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-400" />
              )}
            </div>
          </div>
        </div>

        {/* Verified Only - Modern Toggle Switch */}
        <div>
          <button
            onClick={() => setFilters({ ...filters, verifiedOnly: !filters.verifiedOnly })}
            className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-200 ${
              filters.verifiedOnly
                ? 'bg-blue-50 border-2 border-blue-500'
                : 'bg-gray-50 border-2 border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <BadgeCheck className={`w-5 h-5 ${filters.verifiedOnly ? 'text-blue-600' : 'text-gray-400'}`} />
              <span className={`text-sm font-medium ${filters.verifiedOnly ? 'text-blue-900' : 'text-gray-700'}`}>
                Verified agents only
              </span>
            </div>
            {/* Toggle Switch */}
            <div className={`relative w-12 h-7 rounded-full transition-colors duration-200 ${
              filters.verifiedOnly ? 'bg-blue-600' : 'bg-gray-300'
            }`}>
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200 ${
                filters.verifiedOnly ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </div>
          </button>
        </div>

        {/* Clear Filters - More Prominent */}
        {activeFilterCount > 0 && (
          <button
            onClick={() => setFilters({
              listingType: 'rent',
              propertyType: '',
              state: '',
              area: '',
              bedrooms: '',
              priceRange: '',
              verifiedOnly: false
            })}
            className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2"
          >
            <X className="w-4 h-4" />
            Clear All Filters ({activeFilterCount})
          </button>
        )}

        {isMobile && (
          <button
            onClick={onClose}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg shadow-blue-500/25"
          >
            Show Results
          </button>
        )}
      </div>
    </div>
  )
}

export default function PropertiesPage() {
  const searchParams = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('newest')
  const [selectedProperty, setSelectedProperty] = useState<NigerianProperty | null>(null)

  const [filters, setFilters] = useState({
    listingType: searchParams.get('type') || 'rent',
    propertyType: searchParams.get('property') || '',
    state: '',
    area: searchParams.get('location') || '',
    bedrooms: '',
    priceRange: '',
    verifiedOnly: false
  })

  // Parse location from URL
  useEffect(() => {
    const location = searchParams.get('location')
    if (location) {
      // Check if it's a state or area
      const state = NIGERIAN_STATES.find(s => s.name.toLowerCase() === location.toLowerCase())
      if (state) {
        setFilters(prev => ({ ...prev, state: state.name }))
      } else {
        // Look for area
        for (const s of NIGERIAN_STATES) {
          const area = s.areas.find(a => a.name.toLowerCase() === location.toLowerCase())
          if (area) {
            setFilters(prev => ({ ...prev, state: s.name, area: area.name }))
            break
          }
        }
      }
    }
  }, [searchParams])

  // Filter properties
  const filteredProperties = useMemo(() => {
    let results = [...SAMPLE_PROPERTIES]

    // Filter by listing type
    if (filters.listingType) {
      results = results.filter(p => p.listingType === filters.listingType)
    }

    // Filter by property type
    if (filters.propertyType) {
      results = results.filter(p => p.propertyType === filters.propertyType)
    }

    // Filter by state
    if (filters.state) {
      results = results.filter(p => p.state === filters.state)
    }

    // Filter by area
    if (filters.area) {
      results = results.filter(p => p.area === filters.area)
    }

    // Filter by bedrooms
    if (filters.bedrooms) {
      if (filters.bedrooms === '6+') {
        results = results.filter(p => p.bedrooms >= 6)
      } else if (filters.bedrooms !== 'studio') {
        results = results.filter(p => p.bedrooms === parseInt(filters.bedrooms))
      }
    }

    // Filter by price range
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number)
      results = results.filter(p => p.price >= min && (max === Infinity || p.price <= max))
    }

    // Filter by verified
    if (filters.verifiedOnly) {
      results = results.filter(p => p.isVerifiedAgent)
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        results.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        results.sort((a, b) => b.price - a.price)
        break
      case 'newest':
        results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
    }

    return results
  }, [filters, sortBy])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/logo-transparent.png"
                alt="Ancerlarins"
                width={80}
                height={117}
                className="h-12 w-auto object-contain"
              />
            </Link>

            <div className="hidden md:flex items-center gap-4">
              <Link href="/login" className="text-gray-600 hover:text-gray-900 font-medium">
                Sign In
              </Link>
              <Link
                href="/register"
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors"
              >
                List Property
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Search Bar */}
      <div className="bg-white border-b border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by location, property type..."
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => setShowFilters(true)}
              className="md:hidden px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl flex items-center gap-2"
            >
              <SlidersHorizontal className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden md:block w-72 flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <h2 className="font-semibold text-lg mb-4">Filters</h2>
              <FilterSidebar filters={filters} setFilters={setFilters} />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {filters.area || filters.state || 'All'} Properties
                </h1>
                <p className="text-gray-600 text-sm">
                  {filteredProperties.length} properties found
                </p>
              </div>

              <div className="flex items-center gap-3">
                {/* Sort */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-white border border-gray-200 rounded-lg pl-4 pr-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="newest">Newest First</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                  <ArrowUpDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>

                {/* View Toggle */}
                <div className="hidden sm:flex bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''}`}
                  >
                    <Grid3X3 className="w-4 h-4 text-gray-600" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : ''}`}
                  >
                    <List className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {(filters.state || filters.area || filters.propertyType || filters.verifiedOnly) && (
              <div className="flex flex-wrap gap-2 mb-6">
                {filters.state && (
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                    {filters.state}
                    <button onClick={() => setFilters({ ...filters, state: '', area: '' })}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.area && (
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                    {filters.area}
                    <button onClick={() => setFilters({ ...filters, area: '' })}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.propertyType && (
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                    {PROPERTY_TYPES.find(t => t.id === filters.propertyType)?.label}
                    <button onClick={() => setFilters({ ...filters, propertyType: '' })}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.verifiedOnly && (
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                    Verified Only
                    <button onClick={() => setFilters({ ...filters, verifiedOnly: false })}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>
            )}

            {/* Properties Grid */}
            {filteredProperties.length > 0 ? (
              <div className={`grid gap-6 ${
                viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
              }`}>
                {filteredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} onSelect={setSelectedProperty} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No properties found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your filters or search criteria</p>
                <button
                  onClick={() => setFilters({
                    listingType: 'rent',
                    propertyType: '',
                    state: '',
                    area: '',
                    bedrooms: '',
                    priceRange: '',
                    verifiedOnly: false
                  })}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {showFilters && (
        <div className="fixed inset-0 bg-black/50 z-50 md:hidden">
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl max-h-[85vh] overflow-y-auto">
            <FilterSidebar
              filters={filters}
              setFilters={setFilters}
              onClose={() => setShowFilters(false)}
              isMobile
            />
          </div>
        </div>
      )}

      <PropertyModal property={selectedProperty} onClose={() => setSelectedProperty(null)} />
    </div>
  )
}
