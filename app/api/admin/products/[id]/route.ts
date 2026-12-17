import { auth } from '@/lib/auth'
import { getProductById, updateProduct, deleteProduct, generateSlug, getCategoryBySlug } from '@/lib/db/helpers'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  const { id } = await params
  const product = await getProductById(parseInt(id))
  if (!product) return NextResponse.json({ error: 'Produto não encontrado' }, { status: 404 })

  return NextResponse.json(product)
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  const { id } = await params
  try {
    const data = await request.json()
    
    // Se mudou o nome, atualizar slug
    if (data.name) {
      let slug = generateSlug(data.name)
      let counter = 1
      // Verificar se slug já existe em outro produto
      // Simplificado - em produção verificar melhor
      data.slug = slug
    }

    let categoryId = data.category_id ? parseInt(data.category_id) : undefined
    if (!categoryId && data.category_slug) {
      const cat = await getCategoryBySlug(data.category_slug)
      categoryId = cat?.id
    }

    const updateData: any = { ...data }
    if (data.price) updateData.price = parseFloat(data.price)
    if (data.compare_at_price) updateData.compareAtPrice = parseFloat(data.compare_at_price)
    if (categoryId) updateData.categoryId = categoryId
    if (data.featured !== undefined) updateData.featured = data.featured === true
    if (data.active !== undefined) updateData.active = data.active === true
    if (data.stock !== undefined) updateData.stock = parseInt(data.stock)
    if (data.weight) updateData.weight = parseFloat(data.weight)
    if (data.images) updateData.images = data.images
    if (data.dimensions) updateData.dimensions = data.dimensions
    if (data.tags) updateData.tags = data.tags

    await updateProduct(parseInt(id), updateData)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Erro ao atualizar produto:', error)
    return NextResponse.json({ error: 'Erro ao atualizar produto' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  const { id } = await params
  await deleteProduct(parseInt(id))
  return NextResponse.json({ success: true })
}