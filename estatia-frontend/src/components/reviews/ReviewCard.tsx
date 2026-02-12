'use client'

import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { voteOnReview } from '@/store/slices/reviews.slice'
import { RootState, AppDispatch } from '@/store'
import { Review } from '@/types/reviews'
import { StarRating } from '@/components/ui/StarRating'
import { VerificationBadge } from '@/components/verification/VerificationBadge'
import { formatReviewDate } from '@/lib/validations/reviews'
import { cn } from '@/lib/utils'
import {
  ThumbsUp,
  ThumbsDown,
  Flag,
  MoreVertical,
  MessageSquare,
  CheckCircle
} from 'lucide-react'

interface ReviewCardProps {
  review: Review
  showResponse?: boolean
}

export function ReviewCard({ review, showResponse = true }: ReviewCardProps) {
  const dispatch = useDispatch<AppDispatch>()
  const { isAuthenticated } = useSelector((state: RootState) => state.auth)

  const [showOptions, setShowOptions] = useState(false)

  const handleVote = (vote: 'helpful' | 'not-helpful') => {
    if (!isAuthenticated) return
    dispatch(voteOnReview({ reviewId: review.id, vote }))
  }

  return (
    <div className="py-6 border-b border-gray-100 last:border-b-0">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          {review.reviewerPhoto ? (
            <img
              src={review.reviewerPhoto}
              alt={review.reviewerName}
              className="h-10 w-10 rounded-full object-cover"
            />
          ) : (
            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
              <span className="text-sm font-semibold text-blue-600">
                {review.reviewerName.charAt(0)}
              </span>
            </div>
          )}

          <div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-900">{review.reviewerName}</span>
              {review.isVerifiedReviewer && (
                <span className="flex items-center gap-1 text-xs text-green-600">
                  <CheckCircle className="h-3 w-3" />
                  Verified
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500">{formatReviewDate(review.createdAt)}</p>
          </div>
        </div>

        {/* Options menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowOptions(!showOptions)}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
          >
            <MoreVertical className="h-4 w-4" />
          </button>

          {showOptions && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowOptions(false)}
              />
              <div className="absolute right-0 z-20 mt-1 w-40 bg-white rounded-lg shadow-lg border border-gray-100 py-1">
                <button
                  type="button"
                  className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  onClick={() => setShowOptions(false)}
                >
                  <Flag className="h-4 w-4" />
                  Report review
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Rating */}
      <div className="mb-3">
        <StarRating rating={review.rating} readOnly size="sm" showLabel />
      </div>

      {/* Title and Content */}
      <h4 className="font-medium text-gray-900 mb-2">{review.title}</h4>
      <p className="text-gray-600 text-sm whitespace-pre-line">{review.content}</p>

      {/* Response from agent/owner */}
      {showResponse && review.response && (
        <div className="mt-4 pl-4 border-l-2 border-blue-200 bg-blue-50/50 py-3 pr-3 rounded-r-lg">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">
              Response from {review.response.responderName}
            </span>
            <span className="text-xs text-blue-600">
              {formatReviewDate(review.response.createdAt)}
            </span>
          </div>
          <p className="text-sm text-blue-800">{review.response.content}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-4 mt-4">
        <span className="text-xs text-gray-500">Was this review helpful?</span>
        <button
          type="button"
          onClick={() => handleVote('helpful')}
          disabled={!isAuthenticated}
          className={cn(
            'flex items-center gap-1.5 text-sm transition-colors',
            review.userVote === 'helpful'
              ? 'text-green-600'
              : 'text-gray-500 hover:text-green-600',
            !isAuthenticated && 'cursor-not-allowed opacity-50'
          )}
        >
          <ThumbsUp className="h-4 w-4" />
          <span>{review.helpfulCount}</span>
        </button>
        <button
          type="button"
          onClick={() => handleVote('not-helpful')}
          disabled={!isAuthenticated}
          className={cn(
            'flex items-center gap-1.5 text-sm transition-colors',
            review.userVote === 'not-helpful'
              ? 'text-red-600'
              : 'text-gray-500 hover:text-red-600',
            !isAuthenticated && 'cursor-not-allowed opacity-50'
          )}
        >
          <ThumbsDown className="h-4 w-4" />
          <span>{review.notHelpfulCount}</span>
        </button>
      </div>
    </div>
  )
}
