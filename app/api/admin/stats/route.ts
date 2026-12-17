export const runtime = 'nodejs'
import { auth } from '@/lib/auth'
import { getOrdersStats, getProductsCount } from '@/lib/db/helpers'
import { NextResponse } from 'next/server'

export async function GET() {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  const ordersStats = await getOrdersStats()
  const productsCount = await getProductsCount()

  return NextResponse.json({
    ...ordersStats,
    products: productsCount,
  })
}
