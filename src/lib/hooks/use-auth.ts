'use client'

import { useAuth as useAuthContext } from '@/src/components/auth/auth-provider'

/**
 * Re-export useAuth for convenience
 * This allows importing from lib/hooks instead of components/auth
 */
export const useAuth = useAuthContext

/**
 * Hook to require authentication
 * Redirects to login if not authenticated
 */
export function useRequireAuth() {
  const auth = useAuthContext()
  
  if (!auth.isAuthenticated && !auth.isLoading) {
    throw new Error('User must be authenticated to access this resource')
  }
  
  return auth
}

/**
 * Hook to check if user has specific role
 */
export function useHasRole(role: string) {
  const { user } = useAuthContext()
  return user?.accountType === role
}

/**
 * Hook to check if user is premium
 */
export function useIsPremium() {
  const { user } = useAuthContext()
  return user?.isPremium || false
}
