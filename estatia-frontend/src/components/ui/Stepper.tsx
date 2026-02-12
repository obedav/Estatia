'use client'

import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface Step {
  id: string
  title: string
  description?: string
}

interface StepperProps {
  steps: Step[]
  currentStep: number
  onStepClick?: (stepIndex: number) => void
  allowStepClick?: boolean
  completedSteps?: number[]
}

export function Stepper({
  steps,
  currentStep,
  onStepClick,
  allowStepClick = false,
  completedSteps = []
}: StepperProps) {
  const handleStepClick = (index: number) => {
    if (allowStepClick && onStepClick) {
      // Only allow clicking on completed steps or the next available step
      if (index <= currentStep || completedSteps.includes(index)) {
        onStepClick(index)
      }
    }
  }

  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, index) => {
          const isCompleted = completedSteps.includes(index) || index < currentStep
          const isCurrent = index === currentStep
          const isClickable = allowStepClick && (index <= currentStep || completedSteps.includes(index))

          return (
            <li
              key={step.id}
              className={cn(
                'relative flex-1',
                index !== steps.length - 1 && 'pr-8 sm:pr-20'
              )}
            >
              {/* Connector line */}
              {index !== steps.length - 1 && (
                <div
                  className="absolute top-4 left-0 -right-4 sm:-right-10 h-0.5"
                  aria-hidden="true"
                >
                  <div
                    className={cn(
                      'h-full w-full',
                      isCompleted ? 'bg-blue-600' : 'bg-gray-200'
                    )}
                  />
                </div>
              )}

              <div
                className={cn(
                  'relative flex flex-col items-center group',
                  isClickable && 'cursor-pointer'
                )}
                onClick={() => handleStepClick(index)}
              >
                {/* Step circle */}
                <span
                  className={cn(
                    'relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors',
                    isCompleted
                      ? 'bg-blue-600 border-blue-600'
                      : isCurrent
                      ? 'bg-white border-blue-600'
                      : 'bg-white border-gray-300',
                    isClickable && !isCurrent && 'group-hover:border-blue-400'
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-4 w-4 text-white" />
                  ) : (
                    <span
                      className={cn(
                        'text-sm font-medium',
                        isCurrent ? 'text-blue-600' : 'text-gray-500'
                      )}
                    >
                      {index + 1}
                    </span>
                  )}
                </span>

                {/* Step label */}
                <div className="mt-2 text-center">
                  <span
                    className={cn(
                      'text-xs sm:text-sm font-medium',
                      isCurrent
                        ? 'text-blue-600'
                        : isCompleted
                        ? 'text-gray-900'
                        : 'text-gray-500'
                    )}
                  >
                    {step.title}
                  </span>
                  {step.description && (
                    <p className="hidden sm:block text-xs text-gray-500 mt-0.5">
                      {step.description}
                    </p>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

// Vertical stepper variant
interface VerticalStepperProps extends StepperProps {
  orientation?: 'vertical'
}

export function VerticalStepper({
  steps,
  currentStep,
  onStepClick,
  allowStepClick = false,
  completedSteps = []
}: VerticalStepperProps) {
  const handleStepClick = (index: number) => {
    if (allowStepClick && onStepClick) {
      if (index <= currentStep || completedSteps.includes(index)) {
        onStepClick(index)
      }
    }
  }

  return (
    <nav aria-label="Progress" className="flex flex-col">
      <ol className="space-y-4">
        {steps.map((step, index) => {
          const isCompleted = completedSteps.includes(index) || index < currentStep
          const isCurrent = index === currentStep
          const isClickable = allowStepClick && (index <= currentStep || completedSteps.includes(index))

          return (
            <li key={step.id} className="relative">
              <div className="flex items-start">
                {/* Connector line */}
                {index !== steps.length - 1 && (
                  <div
                    className="absolute top-8 left-4 w-0.5 h-full -ml-px"
                    aria-hidden="true"
                  >
                    <div
                      className={cn(
                        'h-full w-full',
                        isCompleted ? 'bg-blue-600' : 'bg-gray-200'
                      )}
                    />
                  </div>
                )}

                <div
                  className={cn(
                    'relative flex items-center group',
                    isClickable && 'cursor-pointer'
                  )}
                  onClick={() => handleStepClick(index)}
                >
                  {/* Step circle */}
                  <span
                    className={cn(
                      'relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors',
                      isCompleted
                        ? 'bg-blue-600 border-blue-600'
                        : isCurrent
                        ? 'bg-white border-blue-600'
                        : 'bg-white border-gray-300',
                      isClickable && !isCurrent && 'group-hover:border-blue-400'
                    )}
                  >
                    {isCompleted ? (
                      <Check className="h-4 w-4 text-white" />
                    ) : (
                      <span
                        className={cn(
                          'text-sm font-medium',
                          isCurrent ? 'text-blue-600' : 'text-gray-500'
                        )}
                      >
                        {index + 1}
                      </span>
                    )}
                  </span>

                  {/* Step label */}
                  <div className="ml-4">
                    <span
                      className={cn(
                        'text-sm font-medium',
                        isCurrent
                          ? 'text-blue-600'
                          : isCompleted
                          ? 'text-gray-900'
                          : 'text-gray-500'
                      )}
                    >
                      {step.title}
                    </span>
                    {step.description && (
                      <p className="text-xs text-gray-500 mt-0.5">
                        {step.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
