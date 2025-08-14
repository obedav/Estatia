'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { Loader2 } from 'lucide-react'

import { initializeAuth } from '@/store/slices/auth.slice'
import { RootState, AppDispatch } from '@/store'

interface ProtectedRouteProps {
  children: React.ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter()
  const dispatch = useDispatch<AppDispatch>()
  const { isAuthenticated, isLoading, token } = useSelector((state: RootState) => state.auth)
  const [isClient, setIsClient] = useState(false)

  // Ensure we're on the client side
  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (isClient) {
      // Initialize auth on component mount
      dispatch(initializeAuth())
    }
  }, [dispatch, isClient])

  useEffect(() => {
    if (isClient && !isLoading && !token && !isAuthenticated) {
      // If no token and not loading, redirect to login
      router.push('/login')
    }
  }, [isLoading, token, isAuthenticated, router, isClient])

  // Don't render anything until we're on the client
  if (!isClient) {
    return null
  }

  // Show loading while checking authentication
  if (isLoading || (!isAuthenticated && token)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto" />
          <p className="mt-2 text-sm text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  // If not authenticated, don't render children (will redirect)
  if (!isAuthenticated) {
    return null
  }

  // User is authenticated, render children
  return <div className="min-h-screen bg-gray-50">{children}</div>
}