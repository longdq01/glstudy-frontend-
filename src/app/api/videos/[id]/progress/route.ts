import { NextRequest, NextResponse } from 'next/server'

const BACKEND_API_URL = process.env.BACKEND_API_URL || 'http://localhost:8080/api/v1'

function getAuthHeaders(req: NextRequest) {
  const accessToken = req.cookies.get('access_token')?.value
  return {
    'Content-Type': 'application/json',
    ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await req.json()
  try {
    const res = await fetch(`${BACKEND_API_URL}/videos/${params.id}/progress`, {
      method: 'POST',
      headers: getAuthHeaders(req),
      body: JSON.stringify(body),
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

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const res = await fetch(`${BACKEND_API_URL}/videos/${params.id}/progress`, {
      method: 'GET',
      headers: getAuthHeaders(req),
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
