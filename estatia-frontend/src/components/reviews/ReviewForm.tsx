'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useDispatch, useSelector } from 'react-redux'
import { reviewSchema, ReviewFormData } from '@/lib/validations/reviews'
import { submitReview, clearError } from '@/store/slices/reviews.slice'
import { RootState, AppDispatch } from '@/store'
import { StarRating } from '@/components/ui/StarRating'
import { RATING_LABELS } from '@/types/reviews'
import { cn } from '@/lib/utils'
import { Loader2, AlertCircle, CheckCircle } from 'lucide-react'

interface ReviewFormProps {
  targetType: 'agent' | 'property'
  targetId: string
  onSuccess?: () => void
}

export function ReviewForm({ targetType, targetId, onSuccess }: ReviewFormProps) {
  const dispatch = useDispatch<AppDispatch>()
  const { isSubmitting, error } = useSelector((state: RootState) => state.reviews)
  const { isAuthenticated } = useSelector((state: RootState) => state.auth)

  const [rating, setRating] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset
  } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      targetType,
      targetId,
      rating: 0,
      title: '',
      content: ''
    }
  })

  const handleRatingChange = (newRating: number) => {
    setRating(newRating)
    setValue('rating', newRating, { shouldValidate: true })
  }

  const onSubmit = async (data: ReviewFormData) => {
    dispatch(clearError())
    const result = await dispatch(submitReview(data))

    if (!result.type.endsWith('rejected')) {
      setSubmitted(true)
      reset()
      setRating(0)
      onSuccess?.()
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="bg-gray-50 rounded-xl p-6 text-center">
        <p className="text-gray-600 mb-4">Please log in to leave a review</p>
        <a
          href="/login"
          className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Log In
        </a>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="bg-green-50 rounded-xl p-6 text-center">
        <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
          <CheckCircle className="h-6 w-6 text-green-600" />
        </div>
        <h3 className="text-lg font-medium text-green-900 mb-2">Thank you for your review!</h3>
        <p className="text-sm text-green-700">
          Your review has been submitted and will be visible after moderation.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 text-sm text-green-700 underline"
        >
          Write another review
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Write a Review</h3>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Rating */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Your Rating <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center gap-4">
            <StarRating rating={rating} onChange={handleRatingChange} size="lg" />
            {rating > 0 && (
              <span className="text-sm font-medium text-gray-600">
                {RATING_LABELS[rating]}
              </span>
            )}
          </div>
          {errors.rating && (
            <p className="mt-2 text-sm text-red-500">{errors.rating.message}</p>
          )}
        </div>

        {/* Title */}
        <div className="mb-4">
          <label htmlFor="reviewTitle" className="block text-sm font-medium text-gray-700 mb-2">
            Review Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="reviewTitle"
            {...register('title')}
            placeholder="Summarize your experience"
            className={cn(
              'w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
              errors.title ? 'border-red-300' : 'border-gray-300'
            )}
          />
          {errors.title && (
            <p className="mt-2 text-sm text-red-500">{errors.title.message}</p>
          )}
        </div>

        {/* Content */}
        <div>
          <label htmlFor="reviewContent" className="block text-sm font-medium text-gray-700 mb-2">
            Your Review <span className="text-red-500">*</span>
          </label>
          <textarea
            id="reviewContent"
            {...register('content')}
            rows={4}
            placeholder="Share details of your experience..."
            className={cn(
              'w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none',
              errors.content ? 'border-red-300' : 'border-gray-300'
            )}
          />
          {errors.content && (
            <p className="mt-2 text-sm text-red-500">{errors.content.message}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting || rating === 0}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Submitting...
          </>
        ) : (
          'Submit Review'
        )}
      </button>
    </form>
  )
}
