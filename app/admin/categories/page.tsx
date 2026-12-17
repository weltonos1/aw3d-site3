'use client'
export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Plus, Loader2, Edit, Trash2, MoreVertical, Save, X } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const categorySchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  slug: z.string().min(2, 'Slug deve ter pelo menos 2 caracteres'),
  description: z.string().optional(),
  icon: z.string().optional(),
  order_index: z.number(),
})

type CategoryForm = z.infer<typeof categorySchema>

interface Category {
  id: number
  name: string
  slug: string
  description: string | null
  icon: string | null
  order_index: number
  product_count?: number
}

const icons = [
  'Gamepad2', 'Home', 'Wrench', 'Sparkles', 'Box', 'Heart', 'Award', 'Gem', 'Zap', 'Truck'
]

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const [showCreate, setShowCreate] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CategoryForm>({
    resolver: zodResolver(categorySchema),
    defaultValues: { order_index: 0 },
  })

  const fetchCategories = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/categories')
      if (res.ok) {
        const data = await res.json()
        setCategories(data)
      }
    } catch {
      console.error('Erro ao buscar categorias')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  const onCreate = async (data: CategoryForm) => {
    try {
      const res = await fetch('/api/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        const result = await res.json()
        setShowCreate(false)
        reset()
        fetchCategories()
      } else {
        alert('Erro ao criar categoria')
      }
    } catch {
      alert('Erro ao criar categoria')
    }
  }

  const onUpdate = async (id: number, data: CategoryForm) => {
    try {
      const res = await fetch(`/api/admin/categories/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        setEditingId(null)
        fetchCategories()
      } else {
        alert('Erro ao atualizar categoria')
      }
    } catch {
      alert('Erro ao atualizar categoria')
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja excluir esta categoria?')) return
    setDeletingId(id)
    try {
      const res = await fetch(`/api/admin/categories/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setCategories(categories.filter(c => c.id !== id))
      } else {
        alert('Erro ao excluir categoria')
      }
    } catch {
      alert('Erro ao excluir categoria')
    } finally {
      setDeletingId(null)
    }
  }

  const startEdit = (cat: Category) => {
    setEditingId(cat.id)
    reset({
      name: cat.name,
      slug: cat.slug,
      description: cat.description || '',
      icon: cat.icon || '',
      order_index: cat.order_index,
    })
  }

  const cancelEdit = () => {
    setEditingId(null)
    reset()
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
          <h1 className="font-jakarta text-3xl font-bold text-white">Categorias</h1>
          <p className="text-slate-400 mt-1">Organize seu catálogo</p>
        </div>
        <button
          onClick={() => { setShowCreate(true); reset(); }}
          className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-background font-semibold rounded-xl hover:shadow-glow-emerald transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Nova Categoria
        </button>
      </div>

      {/* Create Form Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-surface border border-border/50 rounded-2xl p-6 w-full max-w-md animate-in slide-in-from-top-4 duration-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-jakarta text-xl font-bold text-white">Nova Categoria</h2>
              <button onClick={() => setShowCreate(false)} className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit(onCreate)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Nome *</label>
                <input {...register('name')} className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50" />
                {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Slug *</label>
                <input {...register('slug')} className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50" />
                {errors.slug && <p className="mt-1 text-sm text-red-400">{errors.slug.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Descrição</label>
                <textarea {...register('description')} rows={2} className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Ícone (nome do ícone Lucide)</label>
                <input {...register('icon')} className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50" placeholder="Gamepad2, Home, Wrench, Sparkles..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Ordem</label>
                <input type="number" {...register('order_index', { valueAsNumber: true })} className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white focus:outline-none focus:border-cyan-400/50" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowCreate(false)} className="flex-1 px-4 py-2 text-slate-300 hover:text-white font-medium rounded-xl transition-colors">
                  Cancelar
                </button>
                <button type="submit" className="flex-1 px-4 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-background font-semibold rounded-xl hover:shadow-glow-emerald transition-all">
                  Criar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Categories List */}
      <div className="bg-surface/50 border border-border/50 rounded-2xl overflow-hidden">
        {categories.length === 0 ? (
          <div className="p-12 text-center">
            <h3 className="text-lg font-semibold text-slate-400 mb-2">Nenhuma categoria</h3>
            <p className="text-slate-500">Crie a primeira categoria para começar</p>
          </div>
        ) : (
          <div className="divide-y divide-border/30">
            {categories.map((cat) => (
              <div key={cat.id} className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-cyan-400/10 flex items-center justify-center">
                    <span className="text-cyan-400 font-mono text-xs">{cat.icon || '📦'}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{cat.name}</h3>
                    <p className="text-xs text-slate-500 font-mono">/{cat.slug}</p>
                    {cat.description && <p className="text-xs text-slate-400 mt-1">{cat.description}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-slate-400">Ordem: {cat.order_index}</span>
                  {editingId === cat.id ? (
                    <form onSubmit={(e) => { e.preventDefault(); onUpdate(cat.id, { name: watch('name'), slug: watch('slug'), description: watch('description'), icon: watch('icon'), order_index: watch('order_index') }) }} className="flex gap-2">
                      <input {...register('name')} defaultValue={cat.name} className="px-3 py-1.5 bg-slate-900/50 border border-border/50 rounded-lg text-white text-sm w-40" />
                      <input {...register('slug')} defaultValue={cat.slug} className="px-3 py-1.5 bg-slate-900/50 border border-border/50 rounded-lg text-white text-sm w-40" />
                      <button type="submit" className="px-3 py-1.5 bg-emerald-500 text-background text-sm rounded-lg hover:bg-emerald-600">
                        <Save className="w-4 h-4" />
                      </button>
                      <button type="button" onClick={cancelEdit} className="px-3 py-1.5 bg-slate-700 text-slate-300 text-sm rounded-lg hover:bg-slate-600">
                        <X className="w-4 h-4" />
                      </button>
                    </form>
                  ) : (
                    <>
                      <button onClick={() => startEdit(cat)} className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white transition-colors" aria-label="Editar">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(cat.id)} disabled={deletingId === cat.id} className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-red-500/20 hover:text-red-400 transition-colors disabled:opacity-50" aria-label="Excluir">
                        {deletingId === cat.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}