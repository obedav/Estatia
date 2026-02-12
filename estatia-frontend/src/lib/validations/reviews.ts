import { z } from 'zod'

// Review Form Schema
export const reviewSchema = z.object({
  targetType: z.enum(['agent', 'property'], {
    required_error: 'Target type is required'
  }),
  targetId: z.string().min(1, 'Target ID is required'),
  rating: z
    .number()
    .int()
    .min(1, 'Please select a rating')
    .max(5, 'Rating must be between 1 and 5'),
  title: z
    .string()
    .min(5, 'Title must be at least 5 characters')
    .max(100, 'Title must be less than 100 characters'),
  content: z
    .string()
    .min(20, 'Review must be at least 20 characters')
    .max(1000, 'Review must be less than 1000 characters')
})

// Review Response Schema (for agents responding to reviews)
export const reviewResponseSchema = z.object({
  reviewId: z.string().min(1),
  content: z
    .string()
    .min(10, 'Response must be at least 10 characters')
    .max(500, 'Response must be less than 500 characters')
})

// Vote Schema
export const reviewVoteSchema = z.object({
  reviewId: z.string().min(1),
  vote: z.enum(['helpful', 'not-helpful'])
})

// Report Review Schema
export const reportReviewSchema = z.object({
  reviewId: z.string().min(1),
  reason: z.enum([
    'spam',
    'inappropriate',
    'fake',
    'off-topic',
    'other'
  ], {
    required_error: 'Please select a reason'
  }),
  details: z
    .string()
    .max(500, 'Details must be less than 500 characters')
    .optional()
})

// Review Filters Schema
export const reviewFiltersSchema = z.object({
  sortBy: z.enum(['newest', 'oldest', 'highest-rating', 'lowest-rating', 'most-helpful']),
  rating: z.number().int().min(1).max(5).nullable(),
  verified: z.boolean().nullable()
})

// Inferred types
export type ReviewFormData = z.infer<typeof reviewSchema>
export type ReviewResponseFormData = z.infer<typeof reviewResponseSchema>
export type ReviewVoteData = z.infer<typeof reviewVoteSchema>
export type ReportReviewFormData = z.infer<typeof reportReviewSchema>
export type ReviewFiltersData = z.infer<typeof reviewFiltersSchema>

// Rating validation helper
export const isValidRating = (rating: number): boolean => {
  return Number.isInteger(rating) && rating >= 1 && rating <= 5
}

// Calculate rating percentage for display
export const calculateRatingPercentage = (
  distribution: Record<number, number>,
  totalReviews: number
): Record<number, number> => {
  const percentages: Record<number, number> = {}

  for (let i = 1; i <= 5; i++) {
    percentages[i] = totalReviews > 0
      ? Math.round((distribution[i] || 0) / totalReviews * 100)
      : 0
  }

  return percentages
}

// Format review date helper
export const formatReviewDate = (dateString: string): string => {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays === 0) {
    return 'Today'
  } else if (diffDays === 1) {
    return 'Yesterday'
  } else if (diffDays < 7) {
    return `${diffDays} days ago`
  } else if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7)
    return `${weeks} ${weeks === 1 ? 'week' : 'weeks'} ago`
  } else if (diffDays < 365) {
    const months = Math.floor(diffDays / 30)
    return `${months} ${months === 1 ? 'month' : 'months'} ago`
  } else {
    return date.toLocaleDateString('en-NG', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }
}
