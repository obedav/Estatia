'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getAgentVerificationStatus } from '@/store/slices/verification.slice'
import { RootState, AppDispatch } from '@/store'
import { AgentVerificationForm } from '@/components/verification/AgentVerificationForm'
import { VerificationStatusCard } from '@/components/verification/VerificationBadge'
import { ArrowLeft, Shield, Loader2 } from 'lucide-react'

export default function VerificationPage() {
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()
  const { isAuthenticated, isLoading: authLoading } = useSelector(
    (state: RootState) => state.auth
  )
  const { agentVerification, isLoading } = useSelector(
    (state: RootState) => state.verification
  )

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login?redirect=/dashboard/verification')
    }
  }, [isAuthenticated, authLoading, router])

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(getAgentVerificationStatus())
    }
  }, [isAuthenticated, dispatch])

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Dashboard</span>
            </Link>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-600" />
              <h1 className="text-lg font-semibold text-gray-900">Agent Verification</h1>
            </div>
            <div className="w-32" />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Current Status */}
        {agentVerification && (
          <div className="mb-8">
            <VerificationStatusCard
              status={agentVerification.status}
              submittedAt={agentVerification.submittedAt}
              reviewedAt={agentVerification.reviewedAt}
              rejectionReason={agentVerification.rejectionReason}
            />
          </div>
        )}

        {/* Verification Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
          <AgentVerificationForm />
        </div>

        {/* Benefits */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-4 border border-gray-100">
            <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center mb-3">
              <Shield className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="font-medium text-gray-900 mb-1">Trust Badge</h3>
            <p className="text-sm text-gray-500">
              Get a verified badge on your profile and listings
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100">
            <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
              <Shield className="h-5 w-5 text-blue-600" />
            </div>
            <h3 className="font-medium text-gray-900 mb-1">Priority Listing</h3>
            <p className="text-sm text-gray-500">
              Your properties appear higher in search results
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100">
            <div className="h-10 w-10 bg-purple-100 rounded-lg flex items-center justify-center mb-3">
              <Shield className="h-5 w-5 text-purple-600" />
            </div>
            <h3 className="font-medium text-gray-900 mb-1">Client Trust</h3>
            <p className="text-sm text-gray-500">
              Clients prefer verified agents for transactions
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
