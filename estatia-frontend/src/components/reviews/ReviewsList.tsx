'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchReviews,
  fetchReviewStats,
  setFilters,
  setPage
} from '@/store/slices/reviews.slice'
import { RootState, AppDispatch } from '@/store'
import { ReviewCard } from './ReviewCard'
import { ReviewForm } from './ReviewForm'
import { AverageRatingDisplay } from '@/components/ui/StarRating'
import { REVIEW_SORT_OPTIONS } from '@/types/reviews'
import { cn } from '@/lib/utils'
import { Loader2, MessageSquare, ChevronLeft, ChevronRight, Star } from 'lucide-react'

interface ReviewsListProps {
  targetType: 'agent' | 'property'
  targetId: string
  showForm?: boolean
}

export function ReviewsList({ targetType, targetId, showForm = true }: ReviewsListProps) {
  const dispatch = useDispatch<AppDispatch>()
  const {
    reviews,
    stats,
    isLoading,
    filters,
    page,
    pageSize,
    totalPages,
    hasMore
  } = useSelector((state: RootState) => state.reviews)

  useEffect(() => {
    dispatch(fetchReviews({ targetType, targetId, page, pageSize, filters }))
    dispatch(fetchReviewStats({ targetType, targetId }))
  }, [dispatch, targetType, targetId, page, pageSize, filters])

  const handleSortChange = (sortBy: string) => {
    dispatch(setFilters({ sortBy: sortBy as typeof filters.sortBy }))
  }

  const handleRatingFilter = (rating: number | null) => {
    dispatch(setFilters({ rating }))
  }

  const handlePageChange = (newPage: number) => {
    dispatch(setPage(newPage))
  }

  const handleFormSuccess = () => {
    dispatch(fetchReviews({ targetType, targetId, page: 1, pageSize, filters }))
    dispatch(fetchReviewStats({ targetType, targetId }))
  }

  return (
    <div className="space-y-8">
      {/* Stats Section */}
      {stats && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <AverageRatingDisplay
            averageRating={stats.averageRating}
            totalReviews={stats.totalReviews}
            size="lg"
            showDetails
            ratingDistribution={stats.ratingDistribution}
          />
        </div>
      )}

      {/* Review Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <ReviewForm
            targetType={targetType}
            targetId={targetId}
            onSuccess={handleFormSuccess}
          />
        </div>
      )}

      {/* Reviews Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Reviews ({stats?.totalReviews || 0})
            </h3>

            <div className="flex items-center gap-3">
              {/* Rating filter */}
              <div className="flex items-center gap-1">
                {[5, 4, 3, 2, 1].map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    onClick={() =>
                      handleRatingFilter(filters.rating === rating ? null : rating)
                    }
                    className={cn(
                      'flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-colors',
                      filters.rating === rating
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    )}
                  >
                    {rating}
                    <Star className="h-3 w-3 fill-current" />
                  </button>
                ))}
              </div>

              {/* Sort dropdown */}
              <select
                value={filters.sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                {REVIEW_SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Loading state */}
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
          </div>
        )}

        {/* Reviews list */}
        {!isLoading && reviews.length > 0 && (
          <div className="px-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && reviews.length === 0 && (
          <div className="text-center py-12 px-6">
            <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <MessageSquare className="h-6 w-6 text-gray-400" />
            </div>
            <h4 className="text-lg font-medium text-gray-900 mb-2">No reviews yet</h4>
            <p className="text-gray-500">
              {filters.rating
                ? `No ${filters.rating}-star reviews found`
                : 'Be the first to leave a review!'}
            </p>
            {filters.rating && (
              <button
                type="button"
                onClick={() => handleRatingFilter(null)}
                className="mt-4 text-sm text-blue-600 hover:text-blue-700"
              >
                Clear filter
              </button>
            )}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 p-6 border-t border-gray-100">
            <button
              type="button"
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className="p-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="text-sm text-gray-600">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => handlePageChange(page + 1)}
              disabled={!hasMore}
              className="p-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// Compact reviews preview for property cards
interface ReviewsPreviewProps {
  averageRating: number
  totalReviews: number
  recentReviews?: { content: string; rating: number }[]
}

export function ReviewsPreview({ averageRating, totalReviews, recentReviews = [] }: ReviewsPreviewProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className="flex items-center">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={cn(
                'h-4 w-4',
                star <= Math.round(averageRating)
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'fill-gray-200 text-gray-200'
              )}
            />
          ))}
        </div>
        <span className="text-sm font-medium text-gray-900">
          {averageRating.toFixed(1)}
        </span>
        <span className="text-sm text-gray-500">
          ({totalReviews} {totalReviews === 1 ? 'review' : 'reviews'})
        </span>
      </div>

      {recentReviews.length > 0 && (
        <div className="space-y-2">
          {recentReviews.slice(0, 2).map((review, index) => (
            <p key={index} className="text-sm text-gray-600 line-clamp-2">
              &ldquo;{review.content}&rdquo;
            </p>
          ))}
        </div>
      )}
    </div>
  )
}
