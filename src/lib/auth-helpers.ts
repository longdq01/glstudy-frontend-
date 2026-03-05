import { User } from '@/types'

export interface BackendUserInfo {
  id: string
  username: string
  fullName: string
  email: string
  status: number
  emailVerified: boolean
  roles?: string[]
  providers?: string[]
}

export function mapUserInfo(userInfo: BackendUserInfo): User {
  return {
    id: userInfo.id,
    email: userInfo.email,
    displayName: userInfo.fullName,
    role: userInfo.roles?.some((r) => r.toUpperCase().includes('ADMIN')) ? 'ADMIN' : 'LEARNER',
    createdAt: new Date().toISOString(),
  }
}

const isProd = process.env.NODE_ENV === 'production'

export const ACCESS_TOKEN_COOKIE = {
  httpOnly: true,
  secure: isProd,
  sameSite: 'lax' as const,
  maxAge: 900, // 15 minutes
  path: '/',
}

export const REFRESH_TOKEN_COOKIE = {
  httpOnly: true,
  secure: isProd,
  sameSite: 'lax' as const,
  maxAge: 604800, // 7 days
  path: '/',
}
