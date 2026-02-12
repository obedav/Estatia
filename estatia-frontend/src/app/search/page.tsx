'use client'

import { useEffect, Suspense, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import {
  setFilters,
  searchProperties,
  openAdvancedModal,
  setPage
} from '@/store/slices/search.slice'
import { RootState, AppDispatch } from '@/store'
import { SearchAutocomplete } from '@/components/search/SearchAutocomplete'
import { AdvancedSearchModal } from '@/components/search/AdvancedSearchModal'
import { SAMPLE_PROPERTIES, formatNaira, PROPERTY_TYPES, LISTING_TYPES, type NigerianProperty } from '@/lib/data/nigeria'
import PropertyModal from '@/components/ui/PropertyModal'
import { SORT_OPTIONS } from '@/types/search'
import {
  SlidersHorizontal,
  MapPin,
  Bed,
  Bath,
  Ruler,
  Heart,
  Loader2,
  Home,
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  List,
  CheckCircle,
  Sparkles,
  X,
  ArrowUpDown
} from 'lucide-react'
import { cn } from '@/lib/utils'

function SearchPageContent() {
  const dispatch = useDispatch<AppDispatch>()
  const searchParams = useSearchParams()
  const { filters, results, isLoading, total, totalPages } = useSelector(
    (state: RootState) => state.search
  )
  const [mounted, setMounted] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [savedProperties, setSavedProperties] = useState<Set<string>>(new Set())
  const [selectedProperty, setSelectedProperty] = useState<NigerianProperty | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const q = searchParams.get('q') || ''
    const type = searchParams.get('type') || ''
    const property = searchParams.get('property') || ''
    const state = searchParams.get('state') || ''
    const area = searchParams.get('area') || ''
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const beds = searchParams.get('beds') || ''
    const sort = searchParams.get('sort') || 'newest'

    const newFilters = {
      ...filters,
      query: q,
      listingType: type as typeof filters.listingType,
      propertyType: property,
      state,
      area,
      minPrice: minPrice ? parseInt(minPrice) : null,
      maxPrice: maxPrice ? parseInt(maxPrice) : null,
      bedrooms: beds,
      sortBy: sort as typeof filters.sortBy,
      page: 1
    }

    dispatch(setFilters(newFilters))
    dispatch(searchProperties(newFilters))
  }, [searchParams, dispatch])

  const handleSortChange = (sortBy: string) => {
    const newFilters = { ...filters, sortBy: sortBy as typeof filters.sortBy, page: 1 }
    dispatch(setFilters(newFilters))
    dispatch(searchProperties(newFilters))
  }

  const handlePageChange = (page: number) => {
    dispatch(setPage(page))
    dispatch(searchProperties({ ...filters, page }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleSaveProperty = (id: string) => {
    setSavedProperties(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  const displayResults = results.length > 0 ? results : SAMPLE_PROPERTIES
  const displayTotal = total > 0 ? total : SAMPLE_PROPERTIES.length

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600" />
            <Sparkles className="w-6 h-6 text-blue-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <p className="mt-4 text-gray-500 font-medium">Loading properties...</p>
        </div>
      </div>
    )
  }

  const getPropertyTypeLabel = (id: string) => {
    return PROPERTY_TYPES.find((t) => t.id === id)?.label || id
  }

  const getListingTypeLabel = (id: string) => {
    return LISTING_TYPES.find((t) => t.id === id)?.label || id
  }

  const activeFilters = [
    filters.listingType && { label: getListingTypeLabel(filters.listingType), key: 'listingType' },
    filters.propertyType && { label: getPropertyTypeLabel(filters.propertyType), key: 'propertyType' },
    filters.bedrooms && { label: filters.bedrooms === 'studio' ? 'Studio' : `${filters.bedrooms} Beds`, key: 'bedrooms' },
    filters.minPrice && { label: `Min: ${formatNaira(filters.minPrice)}`, key: 'minPrice' },
    filters.maxPrice && { label: `Max: ${formatNaira(filters.maxPrice)}`, key: 'maxPrice' },
  ].filter(Boolean) as { label: string; key: string }[]

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="glass-strong sticky top-0 z-40 border-b border-gray-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center group">
              <Image
                src="/images/logo-transparent.png"
                alt="Ancerlarins"
                width={80}
                height={117}
                className="h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </Link>
            <nav className="hidden md:flex items-center gap-1">
              {['Properties', 'Agents', 'Dashboard'].map((item) => (
                <Link
                  key={item}
                  href={`/${item.toLowerCase()}`}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl font-medium transition-colors"
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Search Bar */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-100 py-4 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <SearchAutocomplete showButton={false} variant="default" />
            </div>
            <button
              type="button"
              onClick={() => dispatch(openAdvancedModal())}
              className={cn(
                'flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold transition-all duration-300',
                activeFilters.length > 0
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 hover:bg-blue-700'
                  : 'border-2 border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              )}
            >
              <SlidersHorizontal className="h-5 w-5" />
              <span className="hidden sm:inline">Filters</span>
              {activeFilters.length > 0 && (
                <span className="px-2 py-0.5 bg-white/20 rounded-full text-sm">
                  {activeFilters.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Results header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Searching...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <span className="text-blue-600">{displayTotal.toLocaleString()}</span>
                  <span>Properties Found</span>
                </span>
              )}
            </h1>
            {(filters.state || filters.area) && (
              <p className="text-gray-500 mt-1 flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {filters.area && `${filters.area}, `}{filters.state}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* View Toggle */}
            <div className="hidden sm:flex bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  'p-2.5 rounded-lg transition-all duration-200',
                  viewMode === 'grid' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'
                )}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={cn(
                  'p-2.5 rounded-lg transition-all duration-200',
                  viewMode === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'
                )}
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            {/* Sort */}
            <div className="relative">
              <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              <select
                value={filters.sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="pl-10 pr-10 py-2.5 border-2 border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-0 focus:border-blue-500 bg-white appearance-none cursor-pointer transition-colors"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Active filters chips */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-sm text-gray-500">Active filters:</span>
            {activeFilters.map((filter) => (
              <span
                key={filter.key}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100"
              >
                {filter.label}
                <button
                  type="button"
                  className="hover:bg-blue-100 rounded-full p-0.5 transition-colors"
                  onClick={() => {
                    const newFilters = { ...filters, [filter.key]: filter.key.includes('Price') ? null : '' }
                    dispatch(setFilters(newFilters))
                    dispatch(searchProperties(newFilters))
                  }}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            <button
              type="button"
              onClick={() => {
                const resetFilters = {
                  ...filters,
                  listingType: '',
                  propertyType: '',
                  bedrooms: '',
                  minPrice: null,
                  maxPrice: null
                }
                dispatch(setFilters(resetFilters))
                dispatch(searchProperties(resetFilters))
              }}
              className="text-sm text-gray-500 hover:text-gray-700 underline"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Loading state */}
        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600" />
                <Sparkles className="w-6 h-6 text-blue-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <p className="mt-4 text-gray-500 font-medium">Finding perfect properties for you...</p>
            </div>
          </div>
        )}

        {/* Results grid */}
        {!isLoading && (
          <div className={cn(
            'grid gap-6',
            viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
          )}>
            {displayResults.map((property: typeof SAMPLE_PROPERTIES[0]) => (
              <div
                key={property.id}
                onClick={() => setSelectedProperty(property)}
                className="group card-modern overflow-hidden cursor-pointer"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={property.images?.[0] || '/placeholder.jpg'}
                    alt={property.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span
                      className={cn(
                        'badge-modern',
                        property.listingType === 'sale'
                          ? 'bg-emerald-500 text-white'
                          : property.listingType === 'rent'
                          ? 'bg-blue-500 text-white'
                          : 'bg-purple-500 text-white'
                      )}
                    >
                      {getListingTypeLabel(property.listingType)}
                    </span>
                  </div>

                  {/* Verified badge */}
                  {property.isVerifiedAgent && (
                    <div className="absolute top-3 right-12">
                      <span className="badge-modern badge-success">
                        <CheckCircle className="h-3 w-3" />
                        Verified
                      </span>
                    </div>
                  )}

                  {/* Save button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleSaveProperty(property.id)
                    }}
                    className={cn(
                      'absolute top-3 right-3 p-2.5 rounded-full transition-all duration-300',
                      savedProperties.has(property.id)
                        ? 'bg-red-500 text-white shadow-lg'
                        : 'bg-white/90 text-gray-600 hover:bg-white hover:text-red-500'
                    )}
                  >
                    <Heart className={cn('h-4 w-4', savedProperties.has(property.id) && 'fill-current')} />
                  </button>

                  {/* Price tag */}
                  <div className="absolute bottom-3 left-3">
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg">
                      <p className="text-lg font-bold text-gray-900">
                        {formatNaira(property.price)}
                        {property.listingType === 'rent' && (
                          <span className="text-sm font-normal text-gray-500">
                            /{property.priceType === 'annual' ? 'yr' : 'mo'}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-semibold text-gray-900 text-lg line-clamp-1 group-hover:text-blue-600 transition-colors">
                    {property.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-gray-500 mt-2">
                    <MapPin className="h-4 w-4 text-blue-500 flex-shrink-0" />
                    <span className="line-clamp-1 text-sm">
                      {property.area}, {property.state}
                    </span>
                  </div>

                  {/* Specs */}
                  <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-1.5 text-gray-600">
                      <div className="p-1.5 bg-blue-50 rounded-lg">
                        <Bed className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="text-sm font-medium">{property.bedrooms}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-600">
                      <div className="p-1.5 bg-blue-50 rounded-lg">
                        <Bath className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="text-sm font-medium">{property.bathrooms}</span>
                    </div>
                    {property.squareMeters && (
                      <div className="flex items-center gap-1.5 text-gray-600">
                        <div className="p-1.5 bg-blue-50 rounded-lg">
                          <Ruler className="h-4 w-4 text-blue-600" />
                        </div>
                        <span className="text-sm font-medium">{property.squareMeters} sqm</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && displayResults.length === 0 && (
          <div className="text-center py-20">
            <div className="mx-auto w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <Home className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No properties found</h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              We couldn't find any properties matching your criteria. Try adjusting your filters or search for a different location.
            </p>
            <button
              type="button"
              onClick={() => dispatch(openAdvancedModal())}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg shadow-blue-500/25"
            >
              Adjust Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            <button
              type="button"
              onClick={() => handlePageChange(filters.page - 1)}
              disabled={filters.page === 1}
              className="p-3 border-2 border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 hover:border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum: number
              if (totalPages <= 5) {
                pageNum = i + 1
              } else if (filters.page <= 3) {
                pageNum = i + 1
              } else if (filters.page >= totalPages - 2) {
                pageNum = totalPages - 4 + i
              } else {
                pageNum = filters.page - 2 + i
              }

              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => handlePageChange(pageNum)}
                  className={cn(
                    'w-12 h-12 rounded-xl font-semibold transition-all duration-200',
                    filters.page === pageNum
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/25'
                      : 'border-2 border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                  )}
                >
                  {pageNum}
                </button>
              )
            })}

            <button
              type="button"
              onClick={() => handlePageChange(filters.page + 1)}
              disabled={filters.page === totalPages}
              className="p-3 border-2 border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 hover:border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </main>

      {/* Advanced Search Modal */}
      <AdvancedSearchModal />

      <PropertyModal property={selectedProperty} onClose={() => setSelectedProperty(null)} />
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600" />
            <Sparkles className="w-6 h-6 text-blue-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <p className="mt-4 text-gray-500 font-medium">Loading...</p>
        </div>
      </div>
    }>
      <SearchPageContent />
    </Suspense>
  )
}
