// Review and Rating Types

export interface Review {
  id: string
  targetType: 'agent' | 'property'
  targetId: string

  // Reviewer info
  reviewerId: string
  reviewerName: string
  reviewerPhoto?: string
  isVerifiedReviewer: boolean

  // Rating
  rating: number // 1-5

  // Review content
  title: string
  content: string

  // Timestamps
  createdAt: string
  updatedAt?: string

  // Moderation
  status: ReviewStatus
  moderatedAt?: string
  moderatedBy?: string

  // Engagement
  helpfulCount: number
  notHelpfulCount: number
  userVote?: 'helpful' | 'not-helpful' | null

  // Response from agent/owner
  response?: ReviewResponse
}

export type ReviewStatus = 'pending' | 'approved' | 'rejected' | 'flagged'

export interface ReviewResponse {
  id: string
  content: string
  responderId: string
  responderName: string
  createdAt: string
}

export interface ReviewFormData {
  targetType: 'agent' | 'property'
  targetId: string
  rating: number
  title: string
  content: string
}

export interface ReviewStats {
  totalReviews: number
  averageRating: number
  ratingDistribution: {
    1: number
    2: number
    3: number
    4: number
    5: number
  }
  recommendationRate: number // Percentage who gave 4+ stars
}

export interface AgentRating {
  agentId: string
  agentName: string
  agentPhoto?: string
  isVerified: boolean
  totalReviews: number
  averageRating: number
  ratingDistribution: {
    1: number
    2: number
    3: number
    4: number
    5: number
  }
  recentReviews: Review[]
}

export interface VoteRequest {
  reviewId: string
  vote: 'helpful' | 'not-helpful'
}

export interface ReviewsListFilters {
  sortBy: ReviewSortOption
  rating: number | null // Filter by specific rating (1-5) or null for all
  verified: boolean | null // Filter by verified reviewers
}

export type ReviewSortOption =
  | 'newest'
  | 'oldest'
  | 'highest-rating'
  | 'lowest-rating'
  | 'most-helpful'

export const REVIEW_SORT_OPTIONS: { value: ReviewSortOption; label: string }[] = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'highest-rating', label: 'Highest Rating' },
  { value: 'lowest-rating', label: 'Lowest Rating' },
  { value: 'most-helpful', label: 'Most Helpful' },
]

export const RATING_LABELS: Record<number, string> = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent'
}

export interface ReviewsState {
  reviews: Review[]
  stats: ReviewStats | null
  isLoading: boolean
  isSubmitting: boolean
  error: string | null

  // Pagination
  page: number
  pageSize: number
  totalPages: number
  hasMore: boolean

  // Filters
  filters: ReviewsListFilters
}

export const initialReviewsState: ReviewsState = {
  reviews: [],
  stats: null,
  isLoading: false,
  isSubmitting: false,
  error: null,
  page: 1,
  pageSize: 10,
  totalPages: 0,
  hasMore: false,
  filters: {
    sortBy: 'newest',
    rating: null,
    verified: null
  }
}

export const initialReviewFormData: ReviewFormData = {
  targetType: 'agent',
  targetId: '',
  rating: 0,
  title: '',
  content: ''
}
