import { NextRequest, NextResponse } from 'next/server'

const BACKEND_API_URL = process.env.BACKEND_API_URL || 'http://localhost:8080/api/v1'

export async function GET(req: NextRequest) {
  const accessToken = req.cookies.get('access_token')?.value
  const { searchParams } = new URL(req.url)

  try {
    const backendUrl = new URL(`${BACKEND_API_URL}/videos`)
    searchParams.forEach((value, key) => {
      backendUrl.searchParams.set(key, value)
    })

    const res = await fetch(backendUrl.toString(), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
    })
    const data = await res.json()
    return NextResponse.json(data, { status: res.status })
  } catch {
    return NextResponse.json(
      { success: false, data: null, error: { code: 'SRV_001', message: 'Lỗi máy chủ' }, timestamp: new Date().toISOString() },
      { status: 500 }
    )
  }
}
