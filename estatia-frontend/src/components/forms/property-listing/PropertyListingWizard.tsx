'use client'

import { createContext, useContext, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'
import { RootState, AppDispatch } from '@/store'
import {
  nextStep,
  prevStep,
  goToStep,
  updateFormData,
  submitPropertyListing,
  clearError
} from '@/store/slices/property-listing.slice'
import { PropertyListingFormData, LISTING_STEPS, WizardContextType } from '@/types/property-listing'
import { validateStep } from '@/lib/validations/property-listing'
import { Stepper } from '@/components/ui/Stepper'
import { BasicInfoStep } from './steps/BasicInfoStep'
import { LocationStep } from './steps/LocationStep'
import { DetailsStep } from './steps/DetailsStep'
import { MediaUploadStep } from './steps/MediaUploadStep'
import { PreviewStep } from './steps/PreviewStep'
import { ChevronLeft, ChevronRight, Save, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

// Create context for wizard
const WizardContext = createContext<WizardContextType | null>(null)

export const useWizard = () => {
  const context = useContext(WizardContext)
  if (!context) {
    throw new Error('useWizard must be used within PropertyListingWizard')
  }
  return context
}

export function PropertyListingWizard() {
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()

  const { formData, currentStep, isSubmitting, submitError } = useSelector(
    (state: RootState) => state.propertyListing
  )

  const handleNextStep = useCallback(() => {
    const validation = validateStep(currentStep, formData)
    if (validation.valid) {
      dispatch(nextStep())
    }
  }, [currentStep, formData, dispatch])

  const handlePrevStep = useCallback(() => {
    dispatch(prevStep())
  }, [dispatch])

  const handleGoToStep = useCallback(
    (step: number) => {
      // Only allow going to completed steps or the current step
      if (step <= currentStep) {
        dispatch(goToStep(step))
      }
    },
    [currentStep, dispatch]
  )

  const handleSetFormData = useCallback(
    (data: Partial<PropertyListingFormData>) => {
      dispatch(updateFormData(data))
    },
    [dispatch]
  )

  const isStepValid = useCallback(
    (step: number) => {
      return validateStep(step, formData).valid
    },
    [formData]
  )

  const handleSubmitListing = useCallback(async () => {
    try {
      await dispatch(submitPropertyListing(formData)).unwrap()
      router.push('/dashboard/properties?success=created')
    } catch {
      // Error is handled in the slice
    }
  }, [dispatch, formData, router])

  const contextValue: WizardContextType = {
    currentStep,
    formData,
    setFormData: handleSetFormData,
    nextStep: handleNextStep,
    prevStep: handlePrevStep,
    goToStep: handleGoToStep,
    isStepValid,
    isSubmitting,
    submitError,
    submitListing: handleSubmitListing
  }

  const steps = LISTING_STEPS.map((step) => ({
    id: step.id,
    title: step.title,
    description: step.description
  }))

  const completedSteps = Array.from({ length: currentStep }, (_, i) => i)

  return (
    <WizardContext.Provider value={contextValue}>
      <div className="max-w-4xl mx-auto">
        {/* Stepper */}
        <div className="mb-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <Stepper
            steps={steps}
            currentStep={currentStep}
            completedSteps={completedSteps}
            onStepClick={handleGoToStep}
            allowStepClick={true}
          />
        </div>

        {/* Form content */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
          {/* Error message */}
          {submitError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-sm text-red-600">{submitError}</p>
              <button
                type="button"
                onClick={() => dispatch(clearError())}
                className="mt-2 text-sm text-red-700 underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Step content */}
          <div className="min-h-[400px]">
            {currentStep === 0 && <BasicInfoStep />}
            {currentStep === 1 && <LocationStep />}
            {currentStep === 2 && <DetailsStep />}
            {currentStep === 3 && <MediaUploadStep />}
            {currentStep === 4 && <PreviewStep />}
          </div>

          {/* Navigation buttons */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrevStep}
              disabled={currentStep === 0 || isSubmitting}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-colors',
                currentStep === 0
                  ? 'text-gray-300 cursor-not-allowed'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              )}
            >
              <ChevronLeft className="h-5 w-5" />
              Previous
            </button>

            <div className="flex items-center gap-3">
              {/* Save draft button (optional) */}
              {currentStep < 4 && (
                <button
                  type="button"
                  className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl font-medium transition-colors"
                >
                  <Save className="h-4 w-4" />
                  Save Draft
                </button>
              )}

              {/* Next / Submit button */}
              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={!isStepValid(currentStep)}
                  className={cn(
                    'flex items-center gap-2 px-6 py-2 rounded-xl font-medium transition-colors',
                    isStepValid(currentStep)
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  )}
                >
                  Next
                  <ChevronRight className="h-5 w-5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitListing}
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-xl font-medium transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Listing'
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </WizardContext.Provider>
  )
}
