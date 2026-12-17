import { auth } from '@/lib/auth'
import { getOrderById, updateOrder } from '@/lib/db/helpers'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  const { id } = await params
  const order = await getOrderById(parseInt(id))
  if (!order) return NextResponse.json({ error: 'Pedido não encontrado' }, { status: 404 })

  return NextResponse.json(order)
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
    await updateOrder(parseInt(id), data)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Erro ao atualizar pedido:', error)
    return NextResponse.json({ error: 'Erro ao atualizar pedido' }, { status: 500 })
  }
}