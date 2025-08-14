// components/providers/AuthInitializer.tsx
'use client'

import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '@/store'
import { initializeAuth } from '@/store/slices/auth.slice'

export function AuthInitializer({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
    console.log('🔄 Initializing auth state...')
    // Initialize authentication state from localStorage
    dispatch(initializeAuth())
  }, [dispatch])

  return <>{children}</>
}