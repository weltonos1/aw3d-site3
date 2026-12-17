export const runtime = 'nodejs'
import { getProducts, getFeaturedProducts } from '@/lib/db/helpers'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category') || undefined
  const featured = searchParams.get('featured') === 'true'
  const active = searchParams.get('active') === 'true' ? true : searchParams.get('active') === 'false' ? false : undefined
  const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined
  const offset = searchParams.get('offset') ? parseInt(searchParams.get('offset')!) : undefined
  const search = searchParams.get('search') || undefined

  if (featured) {
    const products = await getFeaturedProducts(limit || 8)
    return NextResponse.json(products)
  }

  const products = await getProducts({ category, featured, active, limit, offset, search })
  return NextResponse.json(products)
}
