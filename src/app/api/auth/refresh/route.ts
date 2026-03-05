import { NextRequest, NextResponse } from 'next/server'
import { ACCESS_TOKEN_COOKIE, REFRESH_TOKEN_COOKIE } from '@/lib/auth-helpers'

const AUTH_API_URL = process.env.AUTH_API_URL || 'http://localhost:8081'

export async function POST(req: NextRequest) {
  const refreshToken = req.cookies.get('refresh_token')?.value

  if (!refreshToken) {
    return NextResponse.json(
      { success: false, data: null, error: { code: 'AUTH_003', message: 'Refresh token không tồn tại' }, timestamp: new Date().toISOString() },
      { status: 401 }
    )
  }

  try {
    const res = await fetch(`${AUTH_API_URL}/v1/auth/refresh-token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    })
    const data = await res.json()

    if (!data.success || !data.data?.accessToken) {
      return NextResponse.json(data, { status: res.status })
    }

    const response = NextResponse.json(
      { success: true, data: null, error: null, timestamp: new Date().toISOString() },
      { status: 200 }
    )

    response.cookies.set('access_token', data.data.accessToken, ACCESS_TOKEN_COOKIE)
    if (data.data.refreshToken) {
      response.cookies.set('refresh_token', data.data.refreshToken, REFRESH_TOKEN_COOKIE)
    }
    return response
  } catch {
    return NextResponse.json(
      { success: false, data: null, error: { code: 'SRV_001', message: 'Lỗi máy chủ' }, timestamp: new Date().toISOString() },
      { status: 500 }
    )
  }
}
