'use client'

import { CheckCircle, Clock, XCircle, Shield, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { VerificationStatus } from '@/types/verification'

interface VerificationBadgeProps {
  status: VerificationStatus
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
  className?: string
}

export function VerificationBadge({
  status,
  size = 'md',
  showLabel = true,
  className
}: VerificationBadgeProps) {
  const config = {
    unverified: {
      icon: Shield,
      label: 'Unverified',
      bgColor: 'bg-gray-100',
      textColor: 'text-gray-600',
      iconColor: 'text-gray-400'
    },
    pending: {
      icon: Clock,
      label: 'Pending',
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-700',
      iconColor: 'text-yellow-500'
    },
    verified: {
      icon: CheckCircle,
      label: 'Verified',
      bgColor: 'bg-green-100',
      textColor: 'text-green-700',
      iconColor: 'text-green-500'
    },
    rejected: {
      icon: XCircle,
      label: 'Rejected',
      bgColor: 'bg-red-100',
      textColor: 'text-red-700',
      iconColor: 'text-red-500'
    }
  }

  const { icon: Icon, label, bgColor, textColor, iconColor } = config[status]

  const sizeClasses = {
    sm: {
      container: 'px-1.5 py-0.5 text-xs',
      icon: 'h-3 w-3',
      gap: 'gap-1'
    },
    md: {
      container: 'px-2.5 py-1 text-sm',
      icon: 'h-4 w-4',
      gap: 'gap-1.5'
    },
    lg: {
      container: 'px-3 py-1.5 text-base',
      icon: 'h-5 w-5',
      gap: 'gap-2'
    }
  }

  const sizes = sizeClasses[size]

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        bgColor,
        textColor,
        sizes.container,
        sizes.gap,
        className
      )}
    >
      <Icon className={cn(sizes.icon, iconColor)} />
      {showLabel && <span>{label}</span>}
    </span>
  )
}

// Icon-only variant for compact displays
interface VerificationIconProps {
  status: VerificationStatus
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function VerificationIcon({ status, size = 'md', className }: VerificationIconProps) {
  const config = {
    unverified: {
      icon: Shield,
      color: 'text-gray-400'
    },
    pending: {
      icon: Clock,
      color: 'text-yellow-500'
    },
    verified: {
      icon: CheckCircle,
      color: 'text-green-500'
    },
    rejected: {
      icon: XCircle,
      color: 'text-red-500'
    }
  }

  const { icon: Icon, color } = config[status]

  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6'
  }

  return <Icon className={cn(sizeClasses[size], color, className)} />
}

// Verification status card for profile/dashboard
interface VerificationStatusCardProps {
  status: VerificationStatus
  submittedAt?: string
  reviewedAt?: string
  rejectionReason?: string
  onResubmit?: () => void
}

export function VerificationStatusCard({
  status,
  submittedAt,
  reviewedAt,
  rejectionReason,
  onResubmit
}: VerificationStatusCardProps) {
  const config = {
    unverified: {
      icon: Shield,
      title: 'Not Verified',
      description: 'Get verified to increase trust with clients and unlock all features.',
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-200',
      iconBg: 'bg-gray-100',
      iconColor: 'text-gray-500'
    },
    pending: {
      icon: Clock,
      title: 'Verification Pending',
      description: 'Your documents are being reviewed. This usually takes 1-2 business days.',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      iconBg: 'bg-yellow-100',
      iconColor: 'text-yellow-600'
    },
    verified: {
      icon: CheckCircle,
      title: 'Verified Agent',
      description: 'Your account is verified. The verification badge is displayed on your profile.',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    rejected: {
      icon: AlertCircle,
      title: 'Verification Rejected',
      description: rejectionReason || 'Your verification was rejected. Please review and resubmit.',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600'
    }
  }

  const { icon: Icon, title, description, bgColor, borderColor, iconBg, iconColor } = config[status]

  return (
    <div className={cn('rounded-2xl border p-6', bgColor, borderColor)}>
      <div className="flex items-start gap-4">
        <div className={cn('p-3 rounded-xl', iconBg)}>
          <Icon className={cn('h-6 w-6', iconColor)} />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600 mt-1">{description}</p>

          {submittedAt && (
            <p className="text-xs text-gray-500 mt-2">
              Submitted: {new Date(submittedAt).toLocaleDateString()}
            </p>
          )}

          {reviewedAt && (
            <p className="text-xs text-gray-500">
              Reviewed: {new Date(reviewedAt).toLocaleDateString()}
            </p>
          )}

          {(status === 'unverified' || status === 'rejected') && onResubmit && (
            <button
              onClick={onResubmit}
              className="mt-4 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              {status === 'rejected' ? 'Resubmit Documents' : 'Start Verification'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
