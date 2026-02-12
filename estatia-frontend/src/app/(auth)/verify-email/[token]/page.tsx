'use client'

import { use, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Link from 'next/link'
import { verifyEmail, clearError } from '@/store/slices/auth.slice'
import { RootState, AppDispatch } from '@/store'
import { Loader2, CheckCircle, XCircle, Mail } from 'lucide-react'

export default function VerifyEmailPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = use(params)
  const dispatch = useDispatch<AppDispatch>()
  const { isLoading, error, isEmailVerified } = useSelector((state: RootState) => state.auth)

  useEffect(() => {
    if (token) {
      dispatch(clearError())
      dispatch(verifyEmail(token))
    }
  }, [dispatch, token])

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-sm rounded-2xl sm:px-10 border border-gray-100 text-center">
          {isLoading ? (
            <>
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 mb-6">
                <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Verifying your email...
              </h2>
              <p className="text-gray-600">Please wait while we verify your email address.</p>
            </>
          ) : isEmailVerified ? (
            <>
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Email verified!
              </h2>
              <p className="text-gray-600 mb-6">
                Your email has been successfully verified. You can now access all features of your account.
              </p>
              <div className="space-y-3">
                <Link
                  href="/dashboard"
                  className="block w-full px-4 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
                >
                  Go to Dashboard
                </Link>
                <Link
                  href="/login"
                  className="block w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                >
                  Login to your account
                </Link>
              </div>
            </>
          ) : error ? (
            <>
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-6">
                <XCircle className="h-8 w-8 text-red-600" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Verification failed
              </h2>
              <p className="text-gray-600 mb-2">{error}</p>
              <p className="text-sm text-gray-500 mb-6">
                The verification link may have expired or is invalid. Please request a new verification email.
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => {
                    // Could trigger resend verification email
                  }}
                  className="block w-full px-4 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
                >
                  Resend verification email
                </button>
                <Link
                  href="/login"
                  className="block w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                >
                  Back to login
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-gray-100 mb-6">
                <Mail className="h-8 w-8 text-gray-400" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Processing...
              </h2>
              <p className="text-gray-600">Please wait...</p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
