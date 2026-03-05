import { NextRequest, NextResponse } from 'next/server'
import { mapUserInfo, BackendUserInfo } from '@/lib/auth-helpers'

const AUTH_API_URL = process.env.AUTH_API_URL || 'http://localhost:8081'

function getAuthHeaders(req: NextRequest) {
  const accessToken = req.cookies.get('access_token')?.value
  return {
    'Content-Type': 'application/json',
    ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
  }
}

export async function GET(req: NextRequest) {
  try {
    const res = await fetch(`${AUTH_API_URL}/v1/users/me`, {
      method: 'GET',
      headers: getAuthHeaders(req),
    })
    const data = await res.json()

    if (!res.ok || !data.data) {
      return NextResponse.json(
        { success: false, data: null, error: { code: 'AUTH_001', message: data.message || 'Không thể lấy thông tin người dùng' }, timestamp: new Date().toISOString() },
        { status: res.status }
      )
    }

    const user = mapUserInfo(data.data as BackendUserInfo)
    return NextResponse.json(
      { success: true, data: { user }, error: null, timestamp: new Date().toISOString() },
      { status: 200 }
    )
  } catch {
    return NextResponse.json(
      { success: false, data: null, error: { code: 'SRV_001', message: 'Lỗi máy chủ' }, timestamp: new Date().toISOString() },
      { status: 500 }
    )
  }
}

export async function PUT(req: NextRequest) {
  const body = await req.json()
  try {
    const res = await fetch(`${AUTH_API_URL}/v1/users/me`, {
      method: 'PUT',
      headers: getAuthHeaders(req),
      body: JSON.stringify(body),
    })
    const data = await res.json()

    if (!res.ok || !data.data) {
      return NextResponse.json(
        { success: false, data: null, error: { code: 'AUTH_001', message: data.message || 'Không thể cập nhật thông tin người dùng' }, timestamp: new Date().toISOString() },
        { status: res.status }
      )
    }

    const user = mapUserInfo(data.data as BackendUserInfo)
    return NextResponse.json(
      { success: true, data: { user }, error: null, timestamp: new Date().toISOString() },
      { status: 200 }
    )
  } catch {
    return NextResponse.json(
      { success: false, data: null, error: { code: 'SRV_001', message: 'Lỗi máy chủ' }, timestamp: new Date().toISOString() },
      { status: 500 }
    )
  }
}
