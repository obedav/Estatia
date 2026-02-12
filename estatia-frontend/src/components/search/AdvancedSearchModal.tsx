'use client'

import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'
import {
  setFilters,
  resetFilters,
  closeAdvancedModal,
  searchProperties
} from '@/store/slices/search.slice'
import { RootState, AppDispatch } from '@/store'
import {
  NIGERIAN_STATES,
  PROPERTY_TYPES,
  LISTING_TYPES,
  PROPERTY_FEATURES,
  BEDROOM_OPTIONS,
  RENT_PRICE_RANGES,
  SALE_PRICE_RANGES,
  getAreasByState,
  formatNaira
} from '@/lib/data/nigeria'
import { SearchFilters, SORT_OPTIONS } from '@/types/search'
import { X, SlidersHorizontal, Check, RotateCcw, Sparkles, Home, MapPin, Banknote, BedDouble, Zap, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function AdvancedSearchModal() {
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()
  const { filters, isAdvancedModalOpen } = useSelector((state: RootState) => state.search)

  const [localFilters, setLocalFilters] = useState<SearchFilters>(filters)

  useEffect(() => {
    setLocalFilters(filters)
  }, [filters, isAdvancedModalOpen])

  if (!isAdvancedModalOpen) return null

  const priceRanges =
    localFilters.listingType === 'sale' ? SALE_PRICE_RANGES : RENT_PRICE_RANGES
  const areas = localFilters.state ? getAreasByState(localFilters.state) : []

  const handleClose = () => {
    dispatch(closeAdvancedModal())
  }

  const handleReset = () => {
    dispatch(resetFilters())
    setLocalFilters({
      query: '',
      listingType: '',
      propertyType: '',
      state: '',
      area: '',
      minPrice: null,
      maxPrice: null,
      bedrooms: '',
      bathrooms: '',
      features: [],
      isFurnished: null,
      isServiced: null,
      isNewlyBuilt: null,
      hasVerifiedAgent: null,
      sortBy: 'newest',
      page: 1,
      pageSize: 20
    })
  }

  const handleApply = () => {
    dispatch(setFilters(localFilters))
    dispatch(searchProperties(localFilters))
    dispatch(closeAdvancedModal())

    const params = new URLSearchParams()
    if (localFilters.query) params.set('q', localFilters.query)
    if (localFilters.listingType) params.set('type', localFilters.listingType)
    if (localFilters.propertyType) params.set('property', localFilters.propertyType)
    if (localFilters.state) params.set('state', localFilters.state)
    if (localFilters.area) params.set('area', localFilters.area)
    if (localFilters.minPrice) params.set('minPrice', localFilters.minPrice.toString())
    if (localFilters.maxPrice) params.set('maxPrice', localFilters.maxPrice.toString())
    if (localFilters.bedrooms) params.set('beds', localFilters.bedrooms)
    if (localFilters.sortBy !== 'newest') params.set('sort', localFilters.sortBy)

    router.push(`/search?${params.toString()}`)
  }

  const updateFilter = (key: keyof SearchFilters, value: unknown) => {
    setLocalFilters((prev) => ({
      ...prev,
      [key]: value,
      ...(key === 'state' ? { area: '' } : {})
    }))
  }

  const toggleFeature = (featureId: string) => {
    const newFeatures = localFilters.features.includes(featureId)
      ? localFilters.features.filter((f) => f !== featureId)
      : [...localFilters.features, featureId]
    updateFilter('features', newFeatures)
  }

  const featuresByCategory = PROPERTY_FEATURES.reduce((acc, feature) => {
    if (!acc[feature.category]) {
      acc[feature.category] = []
    }
    acc[feature.category].push(feature)
    return acc
  }, {} as Record<string, typeof PROPERTY_FEATURES>)

  const categoryLabels: Record<string, string> = {
    basic: 'Basic Amenities',
    utilities: 'Utilities',
    security: 'Security',
    parking: 'Parking',
    outdoor: 'Outdoor',
    indoor: 'Indoor Facilities',
    other: 'Other'
  }

  const categoryIcons: Record<string, React.ReactNode> = {
    basic: <Home className="w-4 h-4" />,
    utilities: <Zap className="w-4 h-4" />,
    security: <Check className="w-4 h-4" />,
    parking: <Home className="w-4 h-4" />,
    outdoor: <Home className="w-4 h-4" />,
    indoor: <Home className="w-4 h-4" />,
    other: <Sparkles className="w-4 h-4" />
  }

  const activeFiltersCount = [
    localFilters.listingType,
    localFilters.propertyType,
    localFilters.state,
    localFilters.minPrice,
    localFilters.maxPrice,
    localFilters.bedrooms,
    localFilters.features.length > 0,
    localFilters.isFurnished,
    localFilters.isServiced,
    localFilters.hasVerifiedAgent
  ].filter(Boolean).length

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop with blur */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      />

      {/* Modal Panel */}
      <div className="absolute inset-y-0 right-0 max-w-xl w-full bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-blue-50/50 to-blue-100/50">
          <div className="flex items-center gap-4">
            <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl text-white shadow-lg shadow-blue-500/25">
              <SlidersHorizontal className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Advanced Filters</h2>
              {activeFiltersCount > 0 && (
                <p className="text-sm text-gray-500">
                  {activeFiltersCount} filter{activeFiltersCount > 1 ? 's' : ''} active
                </p>
              )}
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all duration-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">

          {/* Listing Type - Large Visual Buttons */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Home className="w-5 h-5 text-blue-600" />
              <label className="text-sm font-semibold text-gray-900">Listing Type</label>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {LISTING_TYPES.map((type) => {
                const isSelected = localFilters.listingType === type.id
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() =>
                      updateFilter('listingType', isSelected ? '' : type.id)
                    }
                    className={cn(
                      'relative px-4 py-4 rounded-2xl border-2 text-center font-semibold transition-all duration-300',
                      isSelected
                        ? 'border-blue-500 bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/30 scale-[1.02]'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                    )}
                  >
                    {isSelected && (
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md">
                        <Check className="w-4 h-4 text-blue-600" />
                      </div>
                    )}
                    {type.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Property Type - Styled Select */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Home className="w-5 h-5 text-blue-600" />
              <label className="text-sm font-semibold text-gray-900">Property Type</label>
            </div>
            <div className="relative">
              <select
                value={localFilters.propertyType}
                onChange={(e) => updateFilter('propertyType', e.target.value)}
                className={cn(
                  'w-full px-4 py-4 rounded-2xl border-2 appearance-none cursor-pointer transition-all duration-200',
                  'bg-white focus:outline-none focus:ring-0',
                  localFilters.propertyType
                    ? 'border-blue-500 bg-blue-50/50 text-blue-900 font-medium'
                    : 'border-gray-200 text-gray-700 hover:border-gray-300'
                )}
              >
                <option value="">All Property Types</option>
                {PROPERTY_TYPES.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.label}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <ArrowRight className="w-5 h-5 text-gray-400 rotate-90" />
              </div>
            </div>
          </div>

          {/* Location */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-blue-600" />
              <label className="text-sm font-semibold text-gray-900">Location</label>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <select
                  value={localFilters.state}
                  onChange={(e) => updateFilter('state', e.target.value)}
                  className={cn(
                    'w-full px-4 py-4 rounded-2xl border-2 appearance-none cursor-pointer transition-all duration-200',
                    'bg-white focus:outline-none focus:ring-0',
                    localFilters.state
                      ? 'border-blue-500 bg-blue-50/50 text-blue-900 font-medium'
                      : 'border-gray-200 text-gray-700 hover:border-gray-300'
                  )}
                >
                  <option value="">All States</option>
                  {NIGERIAN_STATES.map((state) => (
                    <option key={state.code} value={state.name}>
                      {state.name}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <ArrowRight className="w-5 h-5 text-gray-400 rotate-90" />
                </div>
              </div>
              <div className="relative">
                <select
                  value={localFilters.area}
                  onChange={(e) => updateFilter('area', e.target.value)}
                  disabled={!localFilters.state}
                  className={cn(
                    'w-full px-4 py-4 rounded-2xl border-2 appearance-none cursor-pointer transition-all duration-200',
                    'focus:outline-none focus:ring-0',
                    !localFilters.state
                      ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
                      : localFilters.area
                        ? 'border-blue-500 bg-blue-50/50 text-blue-900 font-medium'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  )}
                >
                  <option value="">All Areas</option>
                  {areas.map((area) => (
                    <option key={area.name} value={area.name}>
                      {area.name}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <ArrowRight className="w-5 h-5 text-gray-400 rotate-90" />
                </div>
              </div>
            </div>
          </div>

          {/* Price Range */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Banknote className="w-5 h-5 text-blue-600" />
              <label className="text-sm font-semibold text-gray-900">Price Range</label>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">₦</span>
                <input
                  type="number"
                  value={localFilters.minPrice || ''}
                  onChange={(e) =>
                    updateFilter('minPrice', e.target.value ? parseInt(e.target.value) : null)
                  }
                  placeholder="Min Price"
                  className={cn(
                    'w-full pl-10 pr-4 py-4 rounded-2xl border-2 transition-all duration-200',
                    'focus:outline-none focus:ring-0',
                    localFilters.minPrice
                      ? 'border-blue-500 bg-blue-50/50 font-medium'
                      : 'border-gray-200 hover:border-gray-300'
                  )}
                />
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">₦</span>
                <input
                  type="number"
                  value={localFilters.maxPrice || ''}
                  onChange={(e) =>
                    updateFilter('maxPrice', e.target.value ? parseInt(e.target.value) : null)
                  }
                  placeholder="Max Price"
                  className={cn(
                    'w-full pl-10 pr-4 py-4 rounded-2xl border-2 transition-all duration-200',
                    'focus:outline-none focus:ring-0',
                    localFilters.maxPrice
                      ? 'border-blue-500 bg-blue-50/50 font-medium'
                      : 'border-gray-200 hover:border-gray-300'
                  )}
                />
              </div>
            </div>
            {/* Quick price range chips */}
            <div className="flex flex-wrap gap-2">
              {priceRanges.slice(0, 5).map((range) => {
                const isSelected = localFilters.minPrice === range.min &&
                  (range.max === Infinity ? !localFilters.maxPrice : localFilters.maxPrice === range.max)
                return (
                  <button
                    key={range.label}
                    type="button"
                    onClick={() => {
                      updateFilter('minPrice', range.min)
                      updateFilter('maxPrice', range.max === Infinity ? null : range.max)
                    }}
                    className={cn(
                      'px-4 py-2 rounded-xl text-sm font-medium border-2 transition-all duration-200',
                      isSelected
                        ? 'border-blue-500 bg-blue-500 text-white shadow-md shadow-blue-500/25'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                    )}
                  >
                    {range.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Bedrooms */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BedDouble className="w-5 h-5 text-blue-600" />
              <label className="text-sm font-semibold text-gray-900">Bedrooms</label>
            </div>
            <div className="flex flex-wrap gap-2">
              {BEDROOM_OPTIONS.map((option) => {
                const isSelected = localFilters.bedrooms === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() =>
                      updateFilter('bedrooms', isSelected ? '' : option.value)
                    }
                    className={cn(
                      'px-5 py-3 rounded-xl border-2 text-sm font-semibold transition-all duration-200',
                      isSelected
                        ? 'border-blue-500 bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-md shadow-blue-500/25'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                    )}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Features */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <label className="text-sm font-semibold text-gray-900">Features & Amenities</label>
              {localFilters.features.length > 0 && (
                <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                  {localFilters.features.length} selected
                </span>
              )}
            </div>
            <div className="space-y-6">
              {Object.entries(featuresByCategory).map(([category, features]) => (
                <div key={category} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-gray-100 rounded-lg text-gray-500">
                      {categoryIcons[category]}
                    </div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      {categoryLabels[category]}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {features.map((feature) => {
                      const isSelected = localFilters.features.includes(feature.id)
                      return (
                        <button
                          key={feature.id}
                          type="button"
                          onClick={() => toggleFeature(feature.id)}
                          className={cn(
                            'flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 text-sm font-medium transition-all duration-200',
                            isSelected
                              ? 'border-blue-500 bg-blue-500 text-white shadow-md shadow-blue-500/20'
                              : 'border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                          )}
                        >
                          {isSelected && <Check className="h-4 w-4" />}
                          {feature.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Filters - Modern Toggle Style */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-blue-600" />
              <label className="text-sm font-semibold text-gray-900">Quick Filters</label>
            </div>
            <div className="space-y-3">
              {[
                { key: 'hasVerifiedAgent', label: 'Verified Agents Only', description: 'Only show trusted, verified agents' },
                { key: 'isFurnished', label: 'Furnished Properties', description: 'Fully furnished and ready to move in' },
                { key: 'isServiced', label: 'Serviced Apartments', description: 'With 24/7 service and maintenance' },
              ].map((filter) => {
                const isChecked = localFilters[filter.key as keyof SearchFilters] === true
                return (
                  <label
                    key={filter.key}
                    className={cn(
                      'flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200',
                      isChecked
                        ? 'border-blue-500 bg-blue-50/70'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    )}
                  >
                    <div className="flex-1">
                      <p className={cn(
                        'font-semibold transition-colors',
                        isChecked ? 'text-blue-900' : 'text-gray-900'
                      )}>
                        {filter.label}
                      </p>
                      <p className="text-sm text-gray-500">{filter.description}</p>
                    </div>
                    <div className={cn(
                      'relative w-12 h-7 rounded-full transition-all duration-300',
                      isChecked ? 'bg-blue-500' : 'bg-gray-300'
                    )}>
                      <div className={cn(
                        'absolute top-1 w-5 h-5 bg-white rounded-full shadow-md transition-all duration-300',
                        isChecked ? 'left-6' : 'left-1'
                      )} />
                    </div>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={(e) =>
                        updateFilter(filter.key as keyof SearchFilters, e.target.checked ? true : null)
                      }
                      className="sr-only"
                    />
                  </label>
                )
              })}
            </div>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              Sort Results By
            </label>
            <div className="relative">
              <select
                value={localFilters.sortBy}
                onChange={(e) => updateFilter('sortBy', e.target.value)}
                className="w-full px-4 py-4 rounded-2xl border-2 border-gray-200 focus:outline-none focus:ring-0 focus:border-blue-500 bg-white appearance-none cursor-pointer transition-all duration-200"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <ArrowRight className="w-5 h-5 text-gray-400 rotate-90" />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center gap-4 px-6 py-5 border-t border-gray-100 bg-gradient-to-r from-gray-50 to-white">
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-2 px-5 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl font-semibold transition-all duration-200"
          >
            <RotateCcw className="h-4 w-4" />
            Reset All
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30"
          >
            Apply Filters
            {activeFiltersCount > 0 && (
              <span className="px-2 py-0.5 bg-white/20 rounded-full text-sm">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
