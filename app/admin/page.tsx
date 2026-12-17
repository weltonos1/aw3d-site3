'use client'
export const dynamic = 'force-dynamic'

import { Package, ShoppingBag, DollarSign, Users, TrendingUp, Package as PackageIcon, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react'
import Link from 'next/link'

const stats = [
  { label: 'Total de Produtos', value: '24', change: '+3', trend: 'up', icon: Package, color: 'cyan' },
  { label: 'Pedidos Hoje', value: '5', change: '+2', trend: 'up', icon: ShoppingBag, color: 'emerald' },
  { label: 'Receita do Mês', value: 'R$ 12.450', change: '+15%', trend: 'up', icon: DollarSign, color: 'cyan' },
  { label: 'Clientes', value: '128', change: '+8', trend: 'up', icon: Users, color: 'emerald' },
]

const recentOrders = [
  { id: 'AW2412170001', customer: 'João Silva', total: 'R$ 249,90', status: 'confirmed', date: '17/12/2024' },
  { id: 'AW2412170002', customer: 'Maria Santos', total: 'R$ 89,90', status: 'pending', date: '17/12/2024' },
  { id: 'AW2412160003', customer: 'Pedro Oliveira', total: 'R$ 1.299,90', status: 'shipped', date: '16/12/2024' },
  { id: 'AW2412160004', customer: 'Ana Costa', total: 'R$ 149,90', status: 'delivered', date: '16/12/2024' },
  { id: 'AW2412150005', customer: 'Lucas Ferreira', total: 'R$ 349,90', status: 'processing', date: '15/12/2024' },
]

const statusConfig = {
  pending: { label: 'Pendente', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
  confirmed: { label: 'Confirmado', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
  processing: { label: 'Produzindo', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  shipped: { label: 'Enviado', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
  delivered: { label: 'Entregue', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
  cancelled: { label: 'Cancelado', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
}

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-jakarta text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 mt-1">Visão geral do seu negócio</p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/products/new" className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-background font-semibold rounded-xl hover:shadow-glow-emerald transition-all flex items-center gap-2">
            <PackageIcon className="w-4 h-4" />
            Novo Produto
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-surface/50 border border-border/50 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                <p className="font-jakarta text-3xl font-bold text-white mt-1">{stat.value}</p>
              </div>
              <div className={stat.color === 'cyan' ? 'w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center' : 'w-12 h-12 rounded-xl bg-emerald-400/10 flex items-center justify-center'}>
                <stat.icon className={stat.color === 'cyan' ? 'w-6 h-6 text-cyan-400' : 'w-6 h-6 text-emerald-400'} aria-hidden="true" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className={stat.trend === 'up' ? 'flex items-center gap-1 text-sm font-medium text-emerald-400' : stat.trend === 'down' ? 'flex items-center gap-1 text-sm font-medium text-red-400' : 'flex items-center gap-1 text-sm font-medium text-slate-400'}>
                {stat.trend === 'up' && <ArrowUpRight className="w-3 h-3" />}
                {stat.trend === 'down' && <ArrowDownRight className="w-3 h-3" />}
                {stat.trend === 'neutral' && <Minus className="w-3 h-3" />}
                {stat.change}
              </span>
              <span className="text-xs text-slate-500">vs mês anterior</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-surface/50 border border-border/50 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-border/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="font-jakarta text-xl font-bold text-white">Pedidos Recentes</h2>
          <Link href="/admin/orders" className="text-cyan-400 hover:text-cyan-300 text-sm font-medium flex items-center gap-1">
            Ver todos
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Pedido</th>
                <th className="text-left p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Cliente</th>
                <th className="text-left p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Total</th>
                <th className="text-left p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="text-left p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Data</th>
                <th className="text-right p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-border/30 hover:bg-surface/50 transition-colors">
                  <td className="p-4">
                    <Link href={`/admin/orders/${order.id}`} className="font-mono text-sm font-medium text-cyan-400 hover:text-cyan-300">
                      {order.id}
                    </Link>
                  </td>
                  <td className="p-4 text-slate-300">{order.customer}</td>
                  <td className="p-4 font-semibold text-white">{order.total}</td>
                  <td className="p-4">
                    <span className={'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ' + (statusConfig[order.status as keyof typeof statusConfig]?.color || 'bg-slate-500/20 text-slate-400 border-slate-500/30')}>
                      {statusConfig[order.status as keyof typeof statusConfig]?.label || order.status}
                    </span>
                  </td>
                  <td className="p-4 text-slate-400 text-sm">{order.date}</td>
                  <td className="p-4 text-right">
                    <Link href={`/admin/orders/${order.id}`} className="text-cyan-400 hover:text-cyan-300 text-sm font-medium">
                      Ver detalhes
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/admin/products/new" className="bg-surface/50 border border-border/50 rounded-2xl p-6 hover:border-cyan-400/50 hover:shadow-glow-cyan transition-all group">
          <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center mb-4 group-hover:bg-cyan-400/20 transition-colors">
            <Package className="w-6 h-6 text-cyan-400" />
          </div>
          <h3 className="font-semibold text-white mb-1">Novo Produto</h3>
          <p className="text-slate-400 text-sm">Adicionar produto ao catálogo</p>
        </Link>
        <Link href="/admin/orders" className="bg-surface/50 border border-border/50 rounded-2xl p-6 hover:border-emerald-400/50 hover:shadow-glow-emerald transition-all group">
          <div className="w-12 h-12 rounded-xl bg-emerald-400/10 flex items-center justify-center mb-4 group-hover:bg-emerald-400/20 transition-colors">
            <ShoppingBag className="w-6 h-6 text-emerald-400" />
          </div>
          <h3 className="font-semibold text-white mb-1">Gerenciar Pedidos</h3>
          <p className="text-slate-400 text-sm">Ver e atualizar status</p>
        </Link>
        <Link href="/admin/categories" className="bg-surface/50 border border-border/50 rounded-2xl p-6 hover:border-cyan-400/50 transition-all group">
          <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center mb-4 group-hover:bg-cyan-400/20 transition-colors">
            <PackageIcon className="w-6 h-6 text-cyan-400" />
          </div>
          <h3 className="font-semibold text-white mb-1">Categorias</h3>
          <p className="text-slate-400 text-sm">Organizar catálogo</p>
        </Link>
        <Link href="/admin/settings" className="bg-surface/50 border border-border/50 rounded-2xl p-6 hover:border-emerald-400/50 transition-all group">
          <div className="w-12 h-12 rounded-xl bg-emerald-400/10 flex items-center justify-center mb-4 group-hover:bg-emerald-400/20 transition-colors">
            <TrendingUp className="w-6 h-6 text-emerald-400" />
          </div>
          <h3 className="font-semibold text-white mb-1">Configurações</h3>
          <p className="text-slate-400 text-sm">WhatsApp, Shopee, etc.</p>
        </Link>
      </div>
    </div>
  )
}