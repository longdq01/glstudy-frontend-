import { NextRequest, NextResponse } from 'next/server'

const AUTH_API_URL = process.env.AUTH_API_URL || 'http://localhost:8081'

export async function POST(req: NextRequest) {
  const accessToken = req.cookies.get('access_token')?.value

  if (accessToken) {
    await fetch(`${AUTH_API_URL}/v1/auth/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
    }).catch(() => {
      // Ignore backend errors on logout — always clear cookies
    })
  }

  const response = NextResponse.json(
    { success: true, data: null, error: null, timestamp: new Date().toISOString() },
    { status: 200 }
  )
  response.cookies.delete('access_token')
  response.cookies.delete('refresh_token')
  return response
}
