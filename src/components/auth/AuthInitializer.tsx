'use client'
import { useEffect } from 'react'
import { useAuthStore } from '@/stores/auth-store'
import apiClient from '@/lib/api-client'
import { DEV_USER } from '@/lib/dev-user'

export default function AuthInitializer() {
  const { setUser } = useAuthStore()

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_BYPASS_AUTH === 'true') {
      setUser(DEV_USER)
      return
    }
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

  return null
}
