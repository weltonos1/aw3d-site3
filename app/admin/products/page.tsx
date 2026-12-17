'use client'
export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Plus, Search, Filter, MoreVertical, Edit, Trash2, Eye, Star, StarOff, Package, Loader2 } from 'lucide-react'

interface Product {
  id: number
  name: string
  slug: string
  price: number
  category_id: number | null
  category_name: string | null
  featured: number
  active: number
  stock: number
  images: string
}

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [deletingId, setDeletingId] = useState<number | null>(null)

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (statusFilter !== 'all') params.set('active', statusFilter === 'active' ? 'true' : 'false')
      const res = await fetch(`/api/admin/products?${params}`)
      if (res.ok) {
        const data = await res.json()
        setProducts(data)
      }
    } catch {
      console.error('Erro ao buscar produtos')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [statusFilter])

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja excluir este produto?')) return
    setDeletingId(id)
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setProducts(products.filter(p => p.id !== id))
      } else {
        alert('Erro ao excluir produto')
      }
    } catch {
      alert('Erro ao excluir produto')
    } finally {
      setDeletingId(null)
    }
  }

  const toggleFeatured = async (product: Product) => {
    try {
      await fetch(`/api/admin/products/${product.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ featured: product.featured ? 0 : 1 }),
      })
      setProducts(products.map(p => p.id === product.id ? { ...p, featured: p.featured ? 0 : 1 } : p))
    } catch {
      alert('Erro ao atualizar')
    }
  }

  const toggleActive = async (product: Product) => {
    try {
      await fetch(`/api/admin/products/${product.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ active: product.active ? 0 : 1 }),
      })
      setProducts(products.map(p => p.id === product.id ? { ...p, active: p.active ? 0 : 1 } : p))
    } catch {
      alert('Erro ao atualizar')
    }
  }

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                         p.slug.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || p.category_id?.toString() === categoryFilter
    return matchesSearch && matchesCategory
  })

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(price)
  }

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
          <h1 className="font-jakarta text-3xl font-bold text-white">Produtos</h1>
          <p className="text-slate-400 mt-1">Gerencie seu catálogo</p>
        </div>
        <Link href="/admin/products/new" className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-background font-semibold rounded-xl hover:shadow-glow-emerald transition-all flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Novo Produto
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-surface/50 border border-border/50 rounded-2xl p-4 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            type="search"
            placeholder="Buscar produtos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
          />
        </div>
        <div className="flex gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-4 py-2.5 bg-slate-900/50 border border-border/50 rounded-xl text-white focus:outline-none focus:border-cyan-400/50"
          >
            <option value="all">Todos</option>
            <option value="active">Ativos</option>
            <option value="inactive">Inativos</option>
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2.5 bg-slate-900/50 border border-border/50 rounded-xl text-white focus:outline-none focus:border-cyan-400/50"
          >
            <option value="all">Todas Categorias</option>
            <option value="1">Geek & Colecionáveis</option>
            <option value="2">Decoração</option>
            <option value="3">Utilidades & Suportes</option>
            <option value="4">Personalizados</option>
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-surface/50 border border-border/50 rounded-2xl overflow-hidden">
        {filteredProducts.length === 0 ? (
          <div className="p-12 text-center">
            <Package className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-400 mb-2">Nenhum produto encontrado</h3>
            <p className="text-slate-500">Tente ajustar os filtros ou cadastre o primeiro produto</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50 bg-slate-900/30">
                  <th className="text-left p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Produto</th>
                  <th className="text-left p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Categoria</th>
                  <th className="text-left p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Preço</th>
                  <th className="text-center p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Estoque</th>
                  <th className="text-center p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Destaque</th>
                  <th className="text-center p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="text-right p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="border-b border-border/30 hover:bg-surface/50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center overflow-hidden flex-shrink-0">
                          {product.images && product.images.startsWith('[') ? (
                            <img src={JSON.parse(product.images)[0]} alt={product.name} className="w-full h-full object-cover" />
                          ) : (
                            <Package className="w-6 h-6 text-slate-500" />
                          )}
                        </div>
                        <div>
                          <Link href={`/admin/products/${product.id}`} className="font-medium text-white hover:text-cyan-400 transition-colors">
                            {product.name}
                          </Link>
                          <p className="text-xs text-slate-500 font-mono">{product.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-slate-300">{product.category_name || 'Sem categoria'}</td>
                    <td className="p-4 font-semibold text-white">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}</td>
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-medium ${product.stock > 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => toggleFeatured(product)}
                        className={`p-2 rounded-lg transition-colors ${product.featured ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-500 hover:bg-slate-700 hover:text-slate-300'}`}
                        aria-label={product.featured ? 'Remover destaque' : 'Marcar como destaque'}
                      >
                        <Star className={`w-5 h-5 ${product.featured ? 'fill-current' : ''}`} />
                      </button>
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => toggleActive(product)}
                        className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border ${product.active ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30'}`}
                      >
                        {product.active ? 'Ativo' : 'Inativo'}
                      </button>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/admin/products/${product.id}`} className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white transition-colors" aria-label="Editar">
                          <Edit className="w-4 h-4" />
                        </Link>
                        <Link href={`/admin/products/${product.id}`} className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white transition-colors" aria-label="Visualizar" target="_blank">
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(product.id)}
                          disabled={deletingId === product.id}
                          className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-red-500/20 hover:text-red-400 transition-colors disabled:opacity-50"
                          aria-label="Excluir"
                        >
                          {deletingId === product.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}