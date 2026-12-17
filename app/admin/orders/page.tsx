'use client'
export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Loader2, Search, Filter, MoreVertical, Edit, Eye, Truck, CheckCircle, XCircle, Package, Loader2 as LoaderIcon, X } from 'lucide-react'

interface Order {
  id: number
  order_number: string
  customer_name: string
  customer_phone: string
  customer_email: string | null
  customer_address: string | null
  items: string
  subtotal: number
  shipping_cost: number
  total: number
  status: string
  payment_method: string | null
  payment_status: string
  notes: string | null
  created_at: string
}

const statusOptions = [
  { value: 'pending', label: 'Pendente', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
  { value: 'confirmed', label: 'Confirmado', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
  { value: 'processing', label: 'Produzindo', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  { value: 'shipped', label: 'Enviado', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
  { value: 'delivered', label: 'Entregue', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
  { value: 'cancelled', label: 'Cancelado', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
]

const paymentStatusOptions = [
  { value: 'pending', label: 'Pendente', color: 'bg-amber-500/20 text-amber-400' },
  { value: 'paid', label: 'Pago', color: 'bg-emerald-500/20 text-emerald-400' },
  { value: 'failed', label: 'Falhou', color: 'bg-red-500/20 text-red-400' },
  { value: 'refunded', label: 'Reembolsado', color: 'bg-blue-500/20 text-blue-400' },
]

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [updatingId, setUpdatingId] = useState<number | null>(null)

  const fetchOrders = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (statusFilter !== 'all') params.set('status', statusFilter)
      const res = await fetch(`/api/admin/orders?${params}`)
      if (res.ok) {
        const data = await res.json()
        setOrders(data)
      }
    } catch {
      console.error('Erro ao buscar pedidos')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [statusFilter])

  const updateStatus = async (id: number, newStatus: string) => {
    setUpdatingId(id)
    try {
      await fetch(`/api/admin/orders/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o))
    } catch {
      alert('Erro ao atualizar status')
    } finally {
      setUpdatingId(null)
    }
  }

  const updatePaymentStatus = async (id: number, newStatus: string) => {
    try {
      await fetch(`/api/admin/orders/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ payment_status: newStatus }),
      })
      setOrders(orders.map(o => o.id === id ? { ...o, payment_status: newStatus } : o))
    } catch {
      alert('Erro ao atualizar pagamento')
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(price)
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const getStatusConfig = (status: string) => {
    return statusOptions.find(s => s.value === status) || { label: status, color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' }
  }

  const getPaymentStatusConfig = (status: string) => {
    return paymentStatusOptions.find(s => s.value === status) || { label: status, color: 'bg-slate-500/20 text-slate-400' }
  }

  const filteredOrders = orders.filter(o => 
    o.order_number.toLowerCase().includes(search.toLowerCase()) ||
    o.customer_name.toLowerCase().includes(search.toLowerCase()) ||
    o.customer_phone.includes(search)
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-jakarta text-3xl font-bold text-white">Pedidos</h1>
          <p className="text-slate-400 mt-1">Gerencie vendas e acompanhe entregas</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-surface/50 border border-border/50 rounded-2xl p-4 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            type="search"
            placeholder="Buscar por nº pedido, cliente, telefone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 bg-slate-900/50 border border-border/50 rounded-xl text-white focus:outline-none focus:border-cyan-400/50 min-w-[180px]"
        >
          <option value="all">Todos os Status</option>
          {statusOptions.map(s => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </div>

      {/* Orders Table */}
      <div className="bg-surface/50 border border-border/50 rounded-2xl overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="p-12 text-center">
            <Package className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-400 mb-2">Nenhum pedido encontrado</h3>
            <p className="text-slate-500">Tente ajustar os filtros</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50 bg-slate-900/30">
                  <th className="text-left p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Pedido</th>
                  <th className="text-left p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Cliente</th>
                  <th className="text-left p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Itens</th>
                  <th className="text-right p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Total</th>
                  <th className="text-center p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="text-center p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Pagamento</th>
                  <th className="text-center p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Data</th>
                  <th className="text-right p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => {
                  const items = JSON.parse(order.items)
                  const statusConfig = statusOptions.find(s => s.value === order.status) || { label: order.status, color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' }
                  const paymentConfig = paymentStatusOptions.find(s => s.value === order.payment_status) || { label: order.payment_status, color: 'bg-slate-500/20 text-slate-400' }
                  const isExpanded = expandedId === order.id

                  return (
                    <>
                      <tr key={order.id} className={`border-b border-border/30 hover:bg-surface/50 transition-colors ${isExpanded ? 'bg-surface/30' : ''}`}>
                        <td className="p-4">
                          <Link href={`/admin/orders/${order.id}`} className="font-mono text-sm font-medium text-cyan-400 hover:text-cyan-300">
                            {order.order_number}
                          </Link>
                        </td>
                        <td className="p-4">
                          <div>
                            <p className="font-medium text-white">{order.customer_name}</p>
                            <p className="text-xs text-slate-500">{order.customer_phone}</p>
                            {order.customer_email && <p className="text-xs text-slate-500">{order.customer_email}</p>}
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <span className="text-slate-300">{items.length} item{items.length > 1 ? 's' : ''}</span>
                            <button
                              onClick={() => setExpandedId(isExpanded ? null : order.id)}
                              className="p-1 rounded hover:bg-slate-800 text-slate-500 hover:text-slate-300 transition-colors"
                              aria-label={isExpanded ? 'Recolher' : 'Expandir'}
                            >
                              {isExpanded ? <X className="w-4 h-4" /> : <MoreVertical className="w-4 h-4" />}
                            </button>
                          </div>
                        </td>
                        <td className="p-4 text-right font-semibold text-white">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(order.total)}</td>
                        <td className="p-4 text-center">
                          <select
                            value={order.status}
                            onChange={(e) => updateStatus(order.id, e.target.value)}
                            disabled={updatingId === order.id}
                            className={`inline-flex items-center px-2.5 py-1.5 rounded-full text-xs font-medium border ${statusConfig.color} ${updatingId === order.id ? 'opacity-50 cursor-wait' : ''}`}
                          >
                            {statusOptions.map(s => (
                              <option key={s.value} value={s.value}>{s.label}</option>
                            ))}
                          </select>
                        </td>
                        <td className="p-4 text-center">
                          <select
                            value={order.payment_status}
                            onChange={(e) => updatePaymentStatus(order.id, e.target.value)}
                            className={`inline-flex items-center px-2.5 py-1.5 rounded-full text-xs font-medium ${paymentStatusOptions.find(s => s.value === order.payment_status)?.color || 'bg-slate-500/20 text-slate-400'}`}
                          >
                            {paymentStatusOptions.map(s => (
                              <option key={s.value} value={s.value}>{s.label}</option>
                            ))}
                          </select>
                        </td>
                        <td className="p-4 text-center text-slate-400 text-sm whitespace-nowrap">{formatDate(order.created_at)}</td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white transition-colors" aria-label="Ver detalhes">
                              <Eye className="w-4 h-4" />
                            </button>
                            {order.status === 'confirmed' && (
                              <button className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-blue-500/20 hover:text-blue-400 transition-colors" aria-label="Marcar como produzindo">
                                <Package className="w-4 h-4" />
                              </button>
                            )}
                            {order.status === 'processing' && (
                              <button className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-purple-500/20 hover:text-purple-400 transition-colors" aria-label="Marcar como enviado">
                                <Truck className="w-4 h-4" />
                              </button>
                            )}
                            {order.status === 'shipped' && (
                              <button className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-emerald-500/20 hover:text-emerald-400 transition-colors" aria-label="Marcar como entregue">
                                <CheckCircle className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                      
                      {isExpanded && (
                        <tr className="bg-slate-900/30">
                          <td colSpan={8} className="p-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4 bg-slate-800/50 rounded-xl">
                              {/* Items */}
                              <div>
                                <h4 className="font-medium text-white mb-3">Itens do Pedido</h4>
                                <div className="space-y-2">
                                  {items.map((item: any, idx: number) => (
                                    <div key={idx} className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
                                      <div className="w-10 h-10 rounded bg-slate-800 flex items-center justify-center">
                                        <Package className="w-5 h-5 text-slate-500" />
                                      </div>
                                      <div className="flex-1">
                                        <p className="text-sm font-medium text-white">{item.name}</p>
                                        <p className="text-xs text-slate-500">Qtd: {item.quantity} × {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)}</p>
                                      </div>
                                      <p className="text-sm font-semibold text-white">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price * item.quantity)}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Customer Info */}
                              <div>
                                <h4 className="font-medium text-white mb-3">Cliente</h4>
                                <div className="space-y-2 text-sm">
                                  <p><span className="text-slate-500">Nome:</span> <span className="text-white ml-2">{order.customer_name}</span></p>
                                  <p><span className="text-slate-500">Telefone:</span> <span className="text-white ml-2">{order.customer_phone}</span></p>
                                  {order.customer_email && <p><span className="text-slate-500">Email:</span> <span className="text-white ml-2">{order.customer_email}</span></p>}
                                  {order.customer_address && <p><span className="text-slate-500">Endereço:</span> <span className="text-white ml-2">{order.customer_address}</span></p>}
                                </div>
                              </div>

                              {/* Payment & Notes */}
                              <div>
                                <h4 className="font-medium text-white mb-3">Pagamento</h4>
                                <div className="space-y-2 text-sm">
                                  <p><span className="text-slate-500">Método:</span> <span className="text-white ml-2">{order.payment_method || 'WhatsApp'}</span></p>
                                  <p><span className="text-slate-500">Status:</span> 
                                    <span className={`ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${paymentConfig.color}`}>
                                      {paymentConfig.label}
                                    </span>
                                  </p>
                                </div>
                                {order.notes && (
                                  <div className="mt-4">
                                    <h4 className="font-medium text-white mb-2">Observações</h4>
                                    <p className="text-slate-300 text-sm bg-slate-900/50 p-3 rounded-lg">{order.notes}</p>
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(price)
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}