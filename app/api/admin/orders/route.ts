export const runtime = 'nodejs'
import { auth } from '@/lib/auth'
import { getOrders } from '@/lib/db/helpers'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status') || undefined
  const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined
  const offset = searchParams.get('offset') ? parseInt(searchParams.get('offset')!) : undefined

  const orders = await getOrders({ status, limit, offset })
  return NextResponse.json(orders)
}
