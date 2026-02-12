'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useDispatch, useSelector } from 'react-redux'
import { agentVerificationSchema, AgentVerificationFormData } from '@/lib/validations/verification'
import { submitAgentVerification, clearError } from '@/store/slices/verification.slice'
import { RootState, AppDispatch } from '@/store'
import { DocumentUploader } from './DocumentUploader'
import { cn } from '@/lib/utils'
import {
  User,
  Building2,
  FileText,
  AlertCircle,
  Loader2,
  CheckCircle,
  Info
} from 'lucide-react'

export function AgentVerificationForm() {
  const dispatch = useDispatch<AppDispatch>()
  const { isSubmitting, error, agentVerification, uploadProgress } = useSelector(
    (state: RootState) => state.verification
  )

  const [isBusinessAgent, setIsBusinessAgent] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch
  } = useForm<AgentVerificationFormData>({
    resolver: zodResolver(agentVerificationSchema),
    defaultValues: {
      ninNumber: '',
      ninDocument: null,
      idCardDocument: null,
      isBusinessAgent: false,
      businessName: '',
      cacNumber: '',
      cacDocument: null,
      businessAddress: ''
    }
  })

  const ninDocument = watch('ninDocument')
  const idCardDocument = watch('idCardDocument')
  const cacDocument = watch('cacDocument')

  const onSubmit = async (data: AgentVerificationFormData) => {
    dispatch(clearError())

    const formData = new FormData()
    formData.append('ninNumber', data.ninNumber)
    if (data.ninDocument) formData.append('ninDocument', data.ninDocument)
    if (data.idCardDocument) formData.append('idCardDocument', data.idCardDocument)
    formData.append('isBusinessAgent', String(data.isBusinessAgent))

    if (data.isBusinessAgent) {
      if (data.businessName) formData.append('businessName', data.businessName)
      if (data.cacNumber) formData.append('cacNumber', data.cacNumber)
      if (data.cacDocument) formData.append('cacDocument', data.cacDocument)
      if (data.businessAddress) formData.append('businessAddress', data.businessAddress)
    }

    await dispatch(submitAgentVerification(formData))
  }

  // If already verified or pending
  if (agentVerification && agentVerification.status !== 'rejected') {
    return (
      <div className="text-center py-8">
        <div
          className={cn(
            'mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4',
            agentVerification.status === 'verified'
              ? 'bg-green-100'
              : 'bg-yellow-100'
          )}
        >
          {agentVerification.status === 'verified' ? (
            <CheckCircle className="h-8 w-8 text-green-600" />
          ) : (
            <Loader2 className="h-8 w-8 text-yellow-600 animate-spin" />
          )}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {agentVerification.status === 'verified'
            ? 'Verification Complete'
            : 'Verification Pending'}
        </h3>
        <p className="text-gray-600 max-w-md mx-auto">
          {agentVerification.status === 'verified'
            ? 'Your account has been verified. You can now access all agent features.'
            : 'Your verification documents are being reviewed. This usually takes 1-2 business days.'}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Error message */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-800">Submission failed</p>
            <p className="text-sm text-red-600">{error}</p>
          </div>
        </div>
      )}

      {/* Rejection reason */}
      {agentVerification?.status === 'rejected' && agentVerification.rejectionReason && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
          <h4 className="text-sm font-medium text-red-800 mb-1">
            Previous submission was rejected
          </h4>
          <p className="text-sm text-red-600">{agentVerification.rejectionReason}</p>
          <p className="text-sm text-red-600 mt-2">
            Please correct the issues and resubmit your documents.
          </p>
        </div>
      )}

      {/* Info banner */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-start gap-3">
        <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-blue-800">Why verify?</p>
          <p className="text-sm text-blue-600">
            Verified agents get a badge on their profile and listings, increasing trust
            with potential clients. Verification is free and usually takes 1-2 business days.
          </p>
        </div>
      </div>

      {/* Personal Information */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <User className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
            <p className="text-sm text-gray-500">Your NIN and government ID</p>
          </div>
        </div>

        {/* NIN Number */}
        <div>
          <label htmlFor="ninNumber" className="block text-sm font-medium text-gray-700 mb-2">
            National Identification Number (NIN) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="ninNumber"
            {...register('ninNumber')}
            placeholder="Enter 11-digit NIN"
            maxLength={11}
            className={cn(
              'w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
              errors.ninNumber ? 'border-red-300' : 'border-gray-300'
            )}
          />
          {errors.ninNumber && (
            <p className="mt-2 text-sm text-red-500">{errors.ninNumber.message}</p>
          )}
        </div>

        {/* NIN Document */}
        <DocumentUploader
          label="NIN Slip / NIMC Card"
          description="Upload a clear photo of your NIN slip or NIMC ID card"
          required
          value={ninDocument}
          onChange={(file) => setValue('ninDocument', file, { shouldValidate: true })}
          error={errors.ninDocument?.message}
          uploadProgress={uploadProgress['ninDocument']}
        />

        {/* ID Card Document */}
        <DocumentUploader
          label="Government-issued ID"
          description="Driver's license, International passport, or Voter's card"
          required
          value={idCardDocument}
          onChange={(file) => setValue('idCardDocument', file, { shouldValidate: true })}
          error={errors.idCardDocument?.message}
          uploadProgress={uploadProgress['idCardDocument']}
        />
      </div>

      {/* Business Agent Toggle */}
      <div className="p-4 bg-gray-50 rounded-xl">
        <label className="flex items-start gap-4 cursor-pointer">
          <input
            type="checkbox"
            checked={isBusinessAgent}
            onChange={(e) => {
              setIsBusinessAgent(e.target.checked)
              setValue('isBusinessAgent', e.target.checked)
            }}
            className="mt-1 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <div>
            <span className="text-sm font-medium text-gray-900">
              I am a registered real estate agent/company
            </span>
            <p className="text-xs text-gray-500 mt-1">
              If you have a CAC-registered business, provide your company details for
              additional verification.
            </p>
          </div>
        </label>
      </div>

      {/* Business Information */}
      {isBusinessAgent && (
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Building2 className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Business Information</h3>
              <p className="text-sm text-gray-500">Your company details and CAC documents</p>
            </div>
          </div>

          {/* Business Name */}
          <div>
            <label htmlFor="businessName" className="block text-sm font-medium text-gray-700 mb-2">
              Business Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="businessName"
              {...register('businessName')}
              placeholder="Enter registered business name"
              className={cn(
                'w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                errors.businessName ? 'border-red-300' : 'border-gray-300'
              )}
            />
            {errors.businessName && (
              <p className="mt-2 text-sm text-red-500">{errors.businessName.message}</p>
            )}
          </div>

          {/* CAC Number */}
          <div>
            <label htmlFor="cacNumber" className="block text-sm font-medium text-gray-700 mb-2">
              CAC Registration Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="cacNumber"
              {...register('cacNumber')}
              placeholder="e.g., RC123456 or BN123456"
              className={cn(
                'w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                errors.cacNumber ? 'border-red-300' : 'border-gray-300'
              )}
            />
            {errors.cacNumber && (
              <p className="mt-2 text-sm text-red-500">{errors.cacNumber.message}</p>
            )}
          </div>

          {/* CAC Document */}
          <DocumentUploader
            label="CAC Certificate"
            description="Upload your CAC registration certificate"
            required
            value={cacDocument}
            onChange={(file) => setValue('cacDocument', file, { shouldValidate: true })}
            error={errors.cacDocument?.message}
            uploadProgress={uploadProgress['cacDocument']}
          />

          {/* Business Address */}
          <div>
            <label htmlFor="businessAddress" className="block text-sm font-medium text-gray-700 mb-2">
              Business Address
            </label>
            <textarea
              id="businessAddress"
              {...register('businessAddress')}
              rows={3}
              placeholder="Enter your registered business address"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
            />
          </div>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <FileText className="h-5 w-5" />
            Submit for Verification
          </>
        )}
      </button>

      <p className="text-xs text-gray-500 text-center">
        By submitting, you agree that all information provided is accurate and authentic.
        False information may result in account suspension.
      </p>
    </form>
  )
}
