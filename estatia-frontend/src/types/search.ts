// Search Types for Advanced Search and Autocomplete

import { ListingType } from '@/lib/data/nigeria'

export interface SearchFilters {
  query: string
  listingType: ListingType | ''
  propertyType: string
  state: string
  area: string

  // Price filters
  minPrice: number | null
  maxPrice: number | null

  // Property details
  bedrooms: string
  bathrooms: string

  // Features
  features: string[]

  // Additional filters
  isFurnished: boolean | null
  isServiced: boolean | null
  isNewlyBuilt: boolean | null
  hasVerifiedAgent: boolean | null

  // Sort
  sortBy: SortOption

  // Pagination
  page: number
  pageSize: number
}

export type SortOption =
  | 'newest'
  | 'oldest'
  | 'price-low'
  | 'price-high'
  | 'most-viewed'
  | 'most-saved'

export interface SearchResult {
  id: string
  title: string
  description: string
  price: number
  priceType: 'annual' | 'monthly' | 'total'
  listingType: ListingType
  propertyType: string
  state: string
  area: string
  bedrooms: number
  bathrooms: number
  squareMeters: number
  images: string[]
  features: string[]
  isVerifiedAgent: boolean
  isFeatured: boolean
  createdAt: string
  views: number
  saves: number
}

export interface SearchResponse {
  results: SearchResult[]
  total: number
  page: number
  pageSize: number
  totalPages: number
  hasMore: boolean
}

export interface LocationSuggestion {
  type: 'state' | 'area' | 'landmark'
  state: string
  area?: string
  landmark?: string
  displayText: string
}

export interface SavedSearch {
  id: string
  name: string
  filters: SearchFilters
  createdAt: string
  lastUsed: string
  notificationsEnabled: boolean
  newResults: number
}

export interface RecentSearch {
  id: string
  query: string
  filters: Partial<SearchFilters>
  timestamp: string
  resultCount: number
}

export const initialSearchFilters: SearchFilters = {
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
}

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'most-viewed', label: 'Most Viewed' },
  { value: 'most-saved', label: 'Most Saved' },
]

export interface SearchState {
  filters: SearchFilters
  results: SearchResult[]
  isLoading: boolean
  error: string | null
  total: number
  totalPages: number

  // Autocomplete
  suggestions: LocationSuggestion[]
  isLoadingSuggestions: boolean

  // Saved searches
  savedSearches: SavedSearch[]
  recentSearches: RecentSearch[]

  // UI state
  isAdvancedModalOpen: boolean
}

export const initialSearchState: SearchState = {
  filters: initialSearchFilters,
  results: [],
  isLoading: false,
  error: null,
  total: 0,
  totalPages: 0,
  suggestions: [],
  isLoadingSuggestions: false,
  savedSearches: [],
  recentSearches: [],
  isAdvancedModalOpen: false
}
