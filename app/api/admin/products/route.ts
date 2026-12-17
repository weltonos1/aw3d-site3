export const runtime = 'nodejs'
import { auth } from '@/lib/auth'
import { getProducts, createProduct, generateSlug, getCategoryBySlug } from '@/lib/db/helpers'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category') || undefined
  const featured = searchParams.get('featured') === 'true'
  const active = searchParams.get('active') === 'true' ? true : searchParams.get('active') === 'false' ? false : undefined
  const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined
  const offset = searchParams.get('offset') ? parseInt(searchParams.get('offset')!) : undefined

  const products = await getProducts({ category, featured, active, limit, offset })
  return NextResponse.json(products)
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  try {
    const data = await request.json()
    
    // Gerar slug único
    let slug = generateSlug(data.name)
    let counter = 1
    const existingProducts = await getProducts({ category: data.category_id })
    while (existingProducts.some(p => p.slug === slug)) {
      slug = `${generateSlug(data.name)}-${counter}`
      counter++
    }

    let categoryId = data.category_id ? parseInt(data.category_id) : null
    if (!categoryId && data.category_slug) {
      const cat = await getCategoryBySlug(data.category_slug)
      categoryId = cat?.id || null
    }

    const productData = {
      ...data,
      slug,
      price: parseFloat(data.price),
      compareAtPrice: data.compare_at_price ? parseFloat(data.compare_at_price) : null,
      categoryId,
      featured: data.featured === true,
      active: data.active !== false,
      stock: parseInt(data.stock) || 0,
      weight: data.weight ? parseFloat(data.weight) : null,
      images: data.images || [],
      dimensions: data.dimensions || null,
      tags: data.tags || [],
    }

    const result = await createProduct(productData)
    return NextResponse.json({ id: result.lastInsertRowid, slug }, { status: 201 })
  } catch (error) {
    console.error('Erro ao criar produto:', error)
    return NextResponse.json({ error: 'Erro ao criar produto' }, { status: 500 })
  }
}
