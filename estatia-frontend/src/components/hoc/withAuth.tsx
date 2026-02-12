'use client'

import { useEffect, useState, ComponentType } from 'react'
import { useRouter } from 'next/navigation'
import { useSelector } from 'react-redux'
import { RootState } from '@/store'
import { Loader2 } from 'lucide-react'

interface WithAuthOptions {
  redirectTo?: string
}

function withAuth<P extends object>(
  WrappedComponent: ComponentType<P>,
  options: WithAuthOptions = {}
) {
  const { redirectTo = '/login' } = options

  function AuthenticatedComponent(props: P) {
    const router = useRouter()
    const { isAuthenticated, isLoading } = useSelector((state: RootState) => state.auth)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
      setMounted(true)
    }, [])

    useEffect(() => {
      if (mounted && !isLoading && !isAuthenticated) {
        router.replace(redirectTo)
      }
    }, [mounted, isAuthenticated, isLoading, router])

    // Show loading state until mounted and auth is checked
    if (!mounted || isLoading) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <Loader2 className="h-8 w-8 text-blue-600 animate-spin mx-auto" />
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        </div>
      )
    }

    // If not authenticated, show loading while redirecting
    if (!isAuthenticated) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <Loader2 className="h-8 w-8 text-blue-600 animate-spin mx-auto" />
            <p className="mt-4 text-gray-600">Redirecting to login...</p>
          </div>
        </div>
      )
    }

    // Authenticated, render the wrapped component
    return <WrappedComponent {...props} />
  }

  // Set display name for debugging
  AuthenticatedComponent.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`

  return AuthenticatedComponent
}

export default withAuth
