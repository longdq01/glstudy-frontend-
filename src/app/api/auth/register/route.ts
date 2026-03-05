import { NextResponse } from 'next/server'
import { mapUserInfo, ACCESS_TOKEN_COOKIE, REFRESH_TOKEN_COOKIE } from '@/lib/auth-helpers'

const AUTH_API_URL = process.env.AUTH_API_URL || 'http://localhost:8081'

export async function POST(req: Request) {
  const body = await req.json()
  const { displayName, email, password } = body

  // Derive a username from the email prefix
  const username = email.split('@')[0].replace(/[^a-zA-Z0-9_]/g, '_')

  try {
    const res = await fetch(`${AUTH_API_URL}/v1/users/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, fullName: displayName, password, social: false }),
    })
    const data = await res.json()

    if (!res.ok || !data.data) {
      return NextResponse.json(data, { status: res.status })
    }

    const { accessToken, refreshToken, userInfo } = data.data
    const user = mapUserInfo(userInfo)

    const response = NextResponse.json(
      { success: true, data: { user }, error: null, timestamp: new Date().toISOString() },
      { status: 200 }
    )

    if (accessToken) response.cookies.set('access_token', accessToken, ACCESS_TOKEN_COOKIE)
    if (refreshToken) response.cookies.set('refresh_token', refreshToken, REFRESH_TOKEN_COOKIE)

    return response
  } catch {
    return NextResponse.json(
      { success: false, data: null, error: { code: 'SRV_001', message: 'Lỗi máy chủ' }, timestamp: new Date().toISOString() },
      { status: 500 }
    )
  }
}
