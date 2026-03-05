'use client'
import { useEffect } from 'react'
import { useAuthStore } from '@/stores/auth-store'
import apiClient from '@/lib/api-client'

export function useAuth() {
  const { user, isAuthenticated, isLoading, setUser, setLoading, logout } = useAuthStore()

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await apiClient.get('/users/me')
        if (res.data.success && res.data.data?.user) {
          setUser(res.data.data.user)
        } else {
          setUser(null)
        }
      } catch {
        setUser(null)
      }
    }
    fetchUser()
  }, [setUser])

  return { user, isAuthenticated, isLoading, logout }
}
