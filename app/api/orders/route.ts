export const runtime = 'nodejs'
import { createOrder, generateOrderNumber, getSetting } from '@/lib/db-helpers'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const data = await request.json()
    
    // Validar dados obrigatórios
    if (!data.customer_name || !data.customer_phone || !data.items || !data.total) {
      return NextResponse.json({ error: 'Dados obrigatórios faltando' }, { status: 400 })
    }

    // Calcular frete
    let shippingCost = 0
    const freeThreshold = parseFloat(getSetting('shipping_free_threshold')?.value || '299.90')
    if (data.subtotal < freeThreshold) {
      shippingCost = 29.90 // Frete fixo por enquanto
    }

    const orderNumber = generateOrderNumber()

    const result = createOrder({
      order_number: orderNumber,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      customer_address: data.customer_address || null,
      items: JSON.stringify(data.items),
      subtotal: parseFloat(data.subtotal),
      shipping_cost: shippingCost,
      total: parseFloat(data.total),
      status: 'pending',
      payment_method: data.payment_method || 'whatsapp',
      payment_status: 'pending',
      notes: data.notes || null,
    })

    return NextResponse.json({ 
      id: result.lastInsertRowid, 
      order_number: orderNumber,
      whatsapp_url: `https://wa.me/${getSetting('whatsapp')?.value || '5511954685492'}?text=${encodeURIComponent(
        `Olá AW3D! Quero confirmar meu pedido ${orderNumber}.`
      )}`
    }, { status: 201 })
  } catch (error) {
    console.error('Erro ao criar pedido:', error)
    return NextResponse.json({ error: 'Erro ao criar pedido' }, { status: 500 })
  }
}
