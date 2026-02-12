'use client'

import { useState, useCallback } from 'react'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { RATING_LABELS } from '@/types/reviews'

interface StarRatingProps {
  rating: number
  onChange?: (rating: number) => void
  size?: 'sm' | 'md' | 'lg'
  readOnly?: boolean
  showLabel?: boolean
  showCount?: boolean
  count?: number
  className?: string
}

export function StarRating({
  rating,
  onChange,
  size = 'md',
  readOnly = false,
  showLabel = false,
  showCount = false,
  count,
  className
}: StarRatingProps) {
  const [hoverRating, setHoverRating] = useState(0)

  const handleMouseEnter = useCallback(
    (star: number) => {
      if (!readOnly) {
        setHoverRating(star)
      }
    },
    [readOnly]
  )

  const handleMouseLeave = useCallback(() => {
    setHoverRating(0)
  }, [])

  const handleClick = useCallback(
    (star: number) => {
      if (!readOnly && onChange) {
        onChange(star)
      }
    },
    [readOnly, onChange]
  )

  const displayRating = hoverRating || rating

  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-7 w-7'
  }

  const gapClasses = {
    sm: 'gap-0.5',
    md: 'gap-1',
    lg: 'gap-1.5'
  }

  return (
    <div className={cn('flex items-center', gapClasses[size], className)}>
      <div
        className={cn('flex items-center', gapClasses[size])}
        onMouseLeave={handleMouseLeave}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= displayRating
          const isHalf = star - 0.5 === displayRating

          return (
            <button
              key={star}
              type="button"
              onClick={() => handleClick(star)}
              onMouseEnter={() => handleMouseEnter(star)}
              disabled={readOnly}
              className={cn(
                'relative transition-transform',
                !readOnly && 'hover:scale-110 cursor-pointer',
                readOnly && 'cursor-default'
              )}
            >
              <Star
                className={cn(
                  sizeClasses[size],
                  'transition-colors',
                  isFilled
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'fill-gray-200 text-gray-200'
                )}
              />
            </button>
          )
        })}
      </div>

      {/* Rating label */}
      {showLabel && displayRating > 0 && (
        <span
          className={cn(
            'text-gray-600 font-medium ml-1',
            size === 'sm' && 'text-xs',
            size === 'md' && 'text-sm',
            size === 'lg' && 'text-base'
          )}
        >
          {RATING_LABELS[Math.round(displayRating)]}
        </span>
      )}

      {/* Review count */}
      {showCount && count !== undefined && (
        <span
          className={cn(
            'text-gray-500 ml-1',
            size === 'sm' && 'text-xs',
            size === 'md' && 'text-sm',
            size === 'lg' && 'text-base'
          )}
        >
          ({count.toLocaleString()})
        </span>
      )}
    </div>
  )
}

// Average rating display component
interface AverageRatingDisplayProps {
  averageRating: number
  totalReviews: number
  size?: 'sm' | 'md' | 'lg'
  showDetails?: boolean
  ratingDistribution?: Record<number, number>
  className?: string
}

export function AverageRatingDisplay({
  averageRating,
  totalReviews,
  size = 'md',
  showDetails = false,
  ratingDistribution,
  className
}: AverageRatingDisplayProps) {
  const textSizes = {
    sm: 'text-2xl',
    md: 'text-3xl',
    lg: 'text-4xl'
  }

  return (
    <div className={cn('space-y-4', className)}>
      {/* Main rating display */}
      <div className="flex items-center gap-4">
        <div className="text-center">
          <div className={cn('font-bold text-gray-900', textSizes[size])}>
            {averageRating.toFixed(1)}
          </div>
          <StarRating rating={averageRating} readOnly size={size} />
          <div className="text-sm text-gray-500 mt-1">
            {totalReviews.toLocaleString()} {totalReviews === 1 ? 'review' : 'reviews'}
          </div>
        </div>

        {/* Rating distribution bars */}
        {showDetails && ratingDistribution && (
          <div className="flex-1 space-y-1">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = ratingDistribution[star] || 0
              const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0

              return (
                <div key={star} className="flex items-center gap-2">
                  <span className="text-xs text-gray-600 w-3">{star}</span>
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-500 w-8 text-right">{count}</span>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

// Compact rating badge
interface RatingBadgeProps {
  rating: number
  size?: 'sm' | 'md'
  className?: string
}

export function RatingBadge({ rating, size = 'sm', className }: RatingBadgeProps) {
  const sizeClasses = {
    sm: 'px-1.5 py-0.5 text-xs',
    md: 'px-2 py-1 text-sm'
  }

  const starSizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4'
  }

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 bg-yellow-50 rounded font-medium text-yellow-700',
        sizeClasses[size],
        className
      )}
    >
      <Star className={cn('fill-yellow-400 text-yellow-400', starSizes[size])} />
      <span>{rating.toFixed(1)}</span>
    </div>
  )
}
