'use client'
export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Loader2, Save, CheckCircle, AlertCircle, Key, User, Mail, Phone, Globe, ShoppingBag, MessageCircle } from 'lucide-react'

const settingsSchema = z.object({
  site_name: z.string().min(2),
  whatsapp: z.string().min(10),
  instagram_url: z.string().url().optional().or(z.literal('')),
  shopee_url: z.string().url().optional().or(z.literal('')),
  currency: z.string(),
  shipping_free_threshold: z.number().min(0),
})

type SettingsForm = z.infer<typeof settingsSchema>

interface Setting {
  key: string
  value: string
  description: string | null
}

export default function AdminSettings() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<SettingsForm>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      site_name: 'AW3D — Arte de criar em 3D',
      whatsapp: '5511954685492',
      instagram_url: 'https://instagram.com/Aw3d_criarem3d',
      shopee_url: 'https://br.shp.ee/jQMxgobt',
      currency: 'BRL',
      shipping_free_threshold: 299.90,
    },
  })

  const fetchSettings = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/settings')
      if (res.ok) {
        const settings = await res.json()
        const values: Record<string, any> = {}
        settings.forEach((s: Setting) => {
          if (s.key === 'shipping_free_threshold') {
            values[s.key] = parseFloat(s.value)
          } else {
            values[s.key] = s.value
          }
        })
        setValue('site_name', values.site_name || '')
        setValue('whatsapp', values.whatsapp || '')
        setValue('instagram_url', values.instagram_url || '')
        setValue('shopee_url', values.shopee_url || '')
        setValue('currency', values.currency || 'BRL')
        setValue('shipping_free_threshold', values.shipping_free_threshold || 299.90)
      }
    } catch {
      console.error('Erro ao buscar configurações')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSettings()
  }, [])

  const onSubmit = async (data: SettingsForm) => {
    setSaving(true)
    setMessage(null)
    try {
      const settingsArray = Object.entries(data).map(([key, value]) => ({
        key,
        value: String(value),
      }))
      
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settingsArray),
      })

      if (res.ok) {
        setMessage({ type: 'success', text: 'Configurações salvas com sucesso!' })
      } else {
        setMessage({ type: 'error', text: 'Erro ao salvar configurações' })
      }
    } catch {
      setMessage({ type: 'error', text: 'Erro ao salvar configurações' })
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
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-jakarta text-3xl font-bold text-white">Configurações</h1>
        <p className="text-slate-400 mt-1">Configure as informações da loja</p>
      </div>

      {message && (
        <div className={`flex items-center gap-3 p-4 rounded-xl border ${message.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
          {message.type === 'success' ? <CheckCircle className="w-5 h-5 flex-shrink-0" /> : <AlertCircle className="w-5 h-5 flex-shrink-0" />}
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* General Settings */}
        <div className="bg-surface/50 border border-border/50 rounded-2xl p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center">
              <Globe className="w-5 h-5 text-cyan-400" />
            </div>
            <h2 className="font-jakarta text-lg font-semibold text-white">Geral</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label htmlFor="site_name" className="block text-sm font-medium text-slate-300 mb-1.5">Nome da Loja *</label>
              <input {...register('site_name')} id="site_name" className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50" />
              {errors.site_name && <p className="mt-1 text-sm text-red-400">{errors.site_name.message}</p>}
            </div>
            
            <div>
              <label htmlFor="currency" className="block text-sm font-medium text-slate-300 mb-1.5">Moeda</label>
              <select {...register('currency')} id="currency" className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white focus:outline-none focus:border-cyan-400/50">
                <option value="BRL">BRL - Real Brasileiro (R$)</option>
                <option value="USD">USD - Dólar Americano ($)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="shipping_free_threshold" className="block text-sm font-medium text-slate-300 mb-1.5">Frete Grátis Acima de</label>
            <input
              type="number"
              step="0.01"
              min="0"
              {...register('shipping_free_threshold', { valueAsNumber: true })}
              id="shipping_free_threshold"
              className="w-full max-w-xs px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
            />
          </div>
        </div>

        {/* Contact & Social */}
        <div className="bg-surface/50 border border-border/50 rounded-2xl p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-400/10 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-emerald-400" />
            </div>
            <h2 className="font-jakarta text-lg font-semibold text-white">Contato e Redes Sociais</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label htmlFor="whatsapp" className="block text-sm font-medium text-slate-300 mb-1.5">WhatsApp (com DDD, sem máscara) *</label>
              <input
                {...register('whatsapp')}
                id="whatsapp"
                className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
                placeholder="5511999999999"
              />
              {errors.whatsapp && <p className="mt-1 text-sm text-red-400">{errors.whatsapp.message}</p>}
            </div>
            
            <div>
              <label htmlFor="instagram_url" className="block text-sm font-medium text-slate-300 mb-1.5">Instagram URL</label>
              <input
                {...register('instagram_url')}
                id="instagram_url"
                className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
                placeholder="https://instagram.com/seuusuario"
              />
              {errors.instagram_url && <p className="mt-1 text-sm text-red-400">{errors.instagram_url.message}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="shopee_url" className="block text-sm font-medium text-slate-300 mb-1.5">Shopee URL</label>
            <input
              {...register('shopee_url')}
              id="shopee_url"
              className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
              placeholder="https://shopee.com.br/sualoja"
            />
            {errors.shopee_url && <p className="mt-1 text-sm text-red-400">{errors.shopee_url.message}</p>}
          </div>
        </div>

        {/* Admin User */}
        <div className="bg-surface/50 border border-border/50 rounded-2xl p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center">
              <User className="w-5 h-5 text-amber-400" />
            </div>
            <h2 className="font-jakarta text-lg font-semibold text-white">Administrador</h2>
          </div>
          
          <div className="text-slate-400 text-sm mb-4">
            Altere sua senha de administrador. O email não pode ser alterado aqui.
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Email (não editável)</label>
              <input type="email" value="admin@aw3d.com" disabled className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-slate-500 cursor-not-allowed" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Nova Senha</label>
              <input type="password" placeholder="•••••••• (deixe vazio para não alterar)" className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50" />
            </div>
          </div>
          <p className="text-xs text-slate-500">A alteração de senha será implementada em breve.</p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-end pt-4 border-t border-border/30">
          <button type="button" onClick={fetchSettings} className="px-6 py-3 text-slate-300 hover:text-white font-medium rounded-xl transition-colors text-center">
            Recarregar
          </button>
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
              'Salvar Configurações'
            )}
          </button>
        </div>
      </form>
    </div>
  )
}