'use client'
export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Loader2, AlertCircle, CheckCircle, Image as ImageIcon, X, Upload, Save, ArrowLeft } from 'lucide-react'

const productSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  slug: z.string().min(2, 'Slug deve ter pelo menos 2 caracteres'),
  description: z.string().optional(),
  short_description: z.string().optional(),
  price: z.number().min(0, 'Preço deve ser maior que zero'),
  compare_at_price: z.number().optional().nullable(),
  category_id: z.number().nullable().optional(),
  featured: z.boolean().optional(),
  active: z.boolean().optional(),
  stock: z.number().min(0),
  sku: z.string().optional(),
  weight: z.number().optional().nullable(),
  dimensions: z.object({
    width: z.number().optional(),
    height: z.number().optional(),
    depth: z.number().optional(),
  }).optional().nullable(),
  material: z.string().optional(),
  color: z.string().optional(),
  tags: z.array(z.string()).optional(),
  seo_title: z.string().optional(),
  seo_description: z.string().optional(),
  images: z.array(z.string()).optional(),
})

type ProductForm = z.infer<typeof productSchema>

const categories = [
  { id: 1, name: 'Geek & Colecionáveis' },
  { id: 2, name: 'Decoração' },
  { id: 3, name: 'Utilidades & Suportes' },
  { id: 4, name: 'Personalizados' },
]

export default function AdminProductForm() {
  const router = useRouter()
  const params = useParams()
  const isEditing = params.id !== 'new'
  const productId = isEditing ? parseInt(params.id as string) : null

  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [images, setImages] = useState<string[]>([])
  const [uploading, setUploading] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<ProductForm>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      featured: false,
      active: true,
      stock: 0,
      images: [],
      dimensions: { width: 0, height: 0, depth: 0 },
      tags: [],
    },
  })

  const watchedImages = watch('images')

  // Fetch product if editing
  useEffect(() => {
    if (isEditing) {
      fetchProduct()
    }
  }, [isEditing])

  const fetchProduct = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/admin/products/${productId}`)
      if (res.ok) {
        const product = await res.json()
        reset({
          ...product,
          featured: Boolean(product.featured),
          active: Boolean(product.active),
          price: product.price,
          compare_at_price: product.compare_at_price,
          stock: product.stock || 0,
          dimensions: product.dimensions ? JSON.parse(product.dimensions) : { width: 0, height: 0, depth: 0 },
          tags: product.tags ? JSON.parse(product.tags) : [],
          images: product.images ? JSON.parse(product.images) : [],
        })
        setImages(product.images ? JSON.parse(product.images) : [])
      } else {
        setError('Produto não encontrado')
      }
    } catch {
      setError('Erro ao carregar produto')
    } finally {
      setLoading(false)
    }
  }

  const handleImageUpload = async (files: FileList) => {
    setUploading(true)
    const formData = new FormData()
    for (const file of Array.from(files)) {
      formData.append('file', file)
    }
    try {
      const res = await fetch('/api/admin/upload', { method: 'POST', body: formData })
      if (res.ok) {
        const data = await res.json()
        const newImages = [...images, data.url]
        setImages(newImages)
        setValue('images', newImages)
      } else {
        alert('Erro no upload')
      }
    } catch {
      alert('Erro no upload')
    } finally {
      setUploading(false)
    }
  }

  const removeImage = (url: string) => {
    const newImages = images.filter(img => img !== url)
    setImages(newImages)
    setValue('images', newImages)
  }

  const onSubmit = async (data: ProductForm) => {
    setSaving(true)
    setError('')
    setSuccess('')
    try {
      const submitData = {
        ...data,
        dimensions: data.dimensions ? JSON.stringify(data.dimensions) : null,
        tags: JSON.stringify(data.tags || []),
        images: JSON.stringify(images),
        price: Number(data.price),
        compare_at_price: data.compare_at_price ? Number(data.compare_at_price) : null,
        category_id: data.category_id || null,
        featured: data.featured ? 1 : 0,
        active: data.active ? 1 : 0,
      }

      const url = isEditing ? `/api/admin/products/${productId}` : '/api/admin/products'
      const method = isEditing ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submitData),
      })

      if (res.ok) {
        setSuccess(isEditing ? 'Produto atualizado com sucesso!' : 'Produto criado com sucesso!')
        setTimeout(() => router.push('/admin/products'), 1500)
      } else {
        const err = await res.json()
        setError(err.error || 'Erro ao salvar produto')
      }
    } catch {
      setError('Erro ao salvar produto')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/admin/products" className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-jakarta text-3xl font-bold text-white">{isEditing ? 'Editar Produto' : 'Novo Produto'}</h1>
            <p className="text-slate-400 mt-1">{isEditing ? 'Atualize as informações do produto' : 'Preencha os dados para cadastrar'}</p>
          </div>
        </div>
      </div>

      {(error || success) && (
        <div className={`flex items-center gap-3 p-4 rounded-xl border ${success ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
          {success ? <CheckCircle className="w-5 h-5 flex-shrink-0" /> : <AlertCircle className="w-5 h-5 flex-shrink-0" />}
          {success || error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Images Section */}
        <div className="bg-surface/50 border border-border/50 rounded-2xl p-6">
          <h2 className="font-jakarta text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-cyan-400" />
            Imagens do Produto
          </h2>
          
          {/* Upload Zone */}
          <div
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${uploading ? 'border-cyan-400/50 bg-cyan-400/5' : 'border-border/50 hover:border-cyan-400/50'}`}
            onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
            onDrop={(e) => { e.preventDefault(); e.stopPropagation(); handleImageUpload(e.dataTransfer.files); }}
          >
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => e.target.files && handleImageUpload(e.target.files)}
              className="hidden"
              id="image-upload"
            />
            <label htmlFor="image-upload" className="cursor-pointer">
              <Upload className="w-10 h-10 mx-auto text-slate-500 mb-4" />
              <p className="text-slate-400 mb-2">Clique ou arraste imagens aqui</p>
              <p className="text-xs text-slate-500">PNG, JPG, WebP, SVG • Máx 5MB cada</p>
            </label>
          </div>

          {/* Image Preview */}
          {images.length > 0 && (
            <div className="mt-6">
              <p className="text-sm text-slate-400 mb-3">{images.length} imagem(ns)</p>
              <div className="flex flex-wrap gap-3">
                {images.map((url, idx) => (
                  <div key={idx} className="relative group w-20 h-20 rounded-lg overflow-hidden">
                    <img src={url} alt={`Produto ${idx + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(url)}
                      className="absolute top-1 right-1 w-6 h-6 rounded-full bg-red-500/90 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                      aria-label="Remover imagem"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    {idx === 0 && (
                      <span className="absolute bottom-1 left-1 bg-cyan-500 text-xs px-1.5 py-0.5 rounded">Capa</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Basic Info */}
        <div className="bg-surface/50 border border-border/50 rounded-2xl p-6 space-y-6">
          <h2 className="font-jakarta text-lg font-semibold text-white mb-4">Informações Básicas</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-1.5">Nome do Produto *</label>
              <input {...register('name')} id="name" className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50" placeholder="Ex: Baby Groot Articulado" />
              {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>}
            </div>
            
            <div>
              <label htmlFor="slug" className="block text-sm font-medium text-slate-300 mb-1.5">Slug (URL) *</label>
              <input {...register('slug')} id="slug" className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50" placeholder="baby-groot-articulado" />
              {errors.slug && <p className="mt-1 text-sm text-red-400">{errors.slug.message}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="category_id" className="block text-sm font-medium text-slate-300 mb-1.5">Categoria *</label>
            <select {...register('category_id', { valueAsNumber: true })} id="category_id" className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white focus:outline-none focus:border-cyan-400/50">
              <option value="">Selecione uma categoria</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label htmlFor="short_description" className="block text-sm font-medium text-slate-300 mb-1.5">Descrição Curta</label>
              <textarea {...register('short_description')} id="short_description" rows={2} className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50" placeholder="Descrição breve para cards e listagens..." />
            </div>
            
            <div>
              <label htmlFor="sku" className="block text-sm font-medium text-slate-300 mb-1.5">SKU / Código</label>
              <input {...register('sku')} id="sku" className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50" placeholder="AW3D-GROOT-001" />
            </div>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-1.5">Descrição Completa</label>
            <textarea {...register('description')} id="description" rows={5} className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50" placeholder="Descrição detalhada do produto..." />
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-surface/50 border border-border/50 rounded-2xl p-6 space-y-6">
          <h2 className="font-jakarta text-lg font-semibold text-white mb-4">Preços e Estoque</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-slate-300 mb-1.5">Preço *</label>
              <input
                type="number"
                step="0.01"
                min="0"
                {...register('price', { valueAsNumber: true })}
                id="price"
                className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
                placeholder="89.90"
              />
              {errors.price && <p className="mt-1 text-sm text-red-400">{errors.price.message}</p>}
            </div>
            
            <div>
              <label htmlFor="compare_at_price" className="block text-sm font-medium text-slate-300 mb-1.5">Preço Comparativo (Riscado)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                {...register('compare_at_price', { valueAsNumber: true })}
                id="compare_at_price"
                className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
                placeholder="129.90"
              />
            </div>
            
            <div>
              <label htmlFor="stock" className="block text-sm font-medium text-slate-300 mb-1.5">Estoque</label>
              <input
                type="number"
                min="0"
                {...register('stock', { valueAsNumber: true })}
                id="stock"
                className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
                placeholder="10"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div>
              <label htmlFor="weight" className="block text-sm font-medium text-slate-300 mb-1.5">Peso (kg)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                {...register('weight', { valueAsNumber: true })}
                id="weight"
                className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
                placeholder="0.5"
              />
            </div>
          </div>
        </div>

        {/* Dimensions */}
        <div className="bg-surface/50 border border-border/50 rounded-2xl p-6 space-y-4">
          <h2 className="font-jakarta text-lg font-semibold text-white mb-4">Dimensões (cm)</h2>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label htmlFor="width" className="block text-sm font-medium text-slate-300 mb-1.5">Largura</label>
              <input
                type="number"
                step="0.1"
                min="0"
                {...register('dimensions.width', { valueAsNumber: true })}
                id="width"
                className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
              />
            </div>
            <div>
              <label htmlFor="height" className="block text-sm font-medium text-slate-300 mb-1.5">Altura</label>
              <input
                type="number"
                step="0.1"
                min="0"
                {...register('dimensions.height', { valueAsNumber: true })}
                id="height"
                className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
              />
            </div>
            <div>
              <label htmlFor="depth" className="block text-sm font-medium text-slate-300 mb-1.5">Profundidade</label>
              <input
                type="number"
                step="0.1"
                min="0"
                {...register('dimensions.depth', { valueAsNumber: true })}
                id="depth"
                className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
              />
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-surface/50 border border-border/50 rounded-2xl p-6 space-y-4">
          <h2 className="font-jakarta text-lg font-semibold text-white mb-4">Informações Adicionais</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label htmlFor="material" className="block text-sm font-medium text-slate-300 mb-1.5">Material</label>
              <input {...register('material')} id="material" className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50" placeholder="PLA Premium" />
            </div>
            <div>
              <label htmlFor="color" className="block text-sm font-medium text-slate-300 mb-1.5">Cor</label>
              <input {...register('color')} id="color" className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50" placeholder="Verde, Azul, Personalizada" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Tags (separadas por vírgula)</label>
            <input
              {...register('tags', {
                setValueAs: (value: string) => value.split(',').map(t => t.trim()).filter(Boolean),
              })}
              className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
              placeholder="articulado, led, presente, colecionavel"
            />
          </div>
        </div>

        {/* SEO */}
        <div className="bg-surface/50 border border-border/50 rounded-2xl p-6 space-y-4">
          <h2 className="font-jakarta text-lg font-semibold text-white mb-4">SEO</h2>
          
          <div>
            <label htmlFor="seo_title" className="block text-sm font-medium text-slate-300 mb-1.5">Título SEO</label>
            <input {...register('seo_title')} id="seo_title" className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50" placeholder="Título para buscadores (máx 60 chars)" maxLength={60} />
          </div>
          
          <div>
            <label htmlFor="seo_description" className="block text-sm font-medium text-slate-300 mb-1.5">Descrição SEO</label>
            <textarea {...register('seo_description')} id="seo_description" rows={2} className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50" placeholder="Descrição para buscadores (máx 160 chars)" maxLength={160} />
          </div>
        </div>

        {/* Status */}
        <div className="bg-surface/50 border border-border/50 rounded-2xl p-6 space-y-4">
          <h2 className="font-jakarta text-lg font-semibold text-white mb-4">Status</h2>
          
          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                {...register('featured')}
                className="w-4 h-4 rounded border-border/50 bg-slate-800 text-emerald-500 focus:ring-emerald-500"
              />
              <span className="text-slate-300">Produto em Destaque (aparece no topo)</span>
            </label>
            
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                {...register('active')}
                className="w-4 h-4 rounded border-border/50 bg-slate-800 text-cyan-500 focus:ring-cyan-500"
                defaultChecked
              />
              <span className="text-slate-300">Produto Ativo (visível no site)</span>
            </label>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-end pt-4 border-t border-border/30">
          <Link href="/admin/products" className="px-6 py-3 text-slate-300 hover:text-white font-medium rounded-xl transition-colors text-center">
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-background font-semibold rounded-xl hover:shadow-glow-emerald transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Salvando...
              </>
            ) : (
              isEditing ? 'Atualizar Produto' : 'Criar Produto'
            )}
          </button>
        </div>
      </form>
    </div>
  )
}