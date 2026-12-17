'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Infinity, Loader2, AlertCircle } from 'lucide-react'

export default function AdminLogin() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get('callbackUrl') || '/admin'
  const error = searchParams.get('error')

  const [email, setEmail] = useState('admin@aw3d.com')
  const [password, setPassword] = useState('aw3d123')
  const [isLoading, setIsLoading] = useState(false)
  const [localError, setLocalError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setLocalError('')

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setLocalError('Email ou senha incorretos')
      } else {
        router.push(callbackUrl)
        router.refresh()
      }
    } catch {
      setLocalError('Erro ao fazer login')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <a href="/" className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="relative w-16 h-16">
              <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00D4FF" />
                    <stop offset="50%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#00D4FF" />
                  </linearGradient>
                </defs>
                <g filter="drop-shadow(0 0 8px rgba(0, 212, 255, 0.6))">
                  <path d="M24 8 C16 8 12 14 12 22 C12 26 14 29 18 31 C20 32 22 31 24 28 C26 31 28 32 30 31 C34 29 36 26 36 22 C36 14 32 8 24 8 Z" stroke="url(#logoGradient)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <path d="M24 40 C32 40 36 34 36 26 C36 22 34 19 30 17 C28 16 26 17 24 20 C22 17 20 16 18 17 C14 19 12 22 12 26 C12 34 16 40 24 40 Z" stroke="url(#logoGradient)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <line x1="24" y1="8" x2="24" y2="40" stroke="#00D4FF" strokeWidth="1" strokeDasharray="4,4" opacity="0.5" />
                  <line x1="12" y1="24" x2="36" y2="24" stroke="#10B981" strokeWidth="1" strokeDasharray="4,4" opacity="0.5" />
                  <circle cx="24" cy="8" r="2" fill="#00D4FF" />
                  <circle cx="24" cy="40" r="2" fill="#10B981" />
                </g>
              </svg>
            </div>
            <div className="text-left">
              <div className="font-jakarta text-2xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                AW3D
              </div>
              <div className="text-slate-400 text-sm">Painel Administrativo</div>
            </div>
          </a>
        </div>

        {/* Form */}
        <div className="bg-surface/50 border border-border/50 rounded-2xl p-8 backdrop-blur-sm">
          <h1 className="font-jakarta text-2xl font-bold text-white text-center mb-2">Entrar</h1>
          <p className="text-slate-400 text-center mb-6">Acesse o painel de controle</p>

          {(error || localError) && (
            <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg text-sm mb-6" role="alert">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {localError || 'Credenciais inválidas'}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
                className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all disabled:opacity-50"
                placeholder="admin@aw3d.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-1.5">
                Senha
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
                className="w-full px-4 py-3 bg-slate-900/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all disabled:opacity-50"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-background font-semibold rounded-xl transition-all hover:shadow-glow-emerald hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Entrando...
                </>
              ) : (
                'Acessar Painel'
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-border/30 text-center text-sm text-slate-500">
            <p>Credenciais padrão:</p>
            <p className="font-mono text-xs bg-slate-900/50 px-2 py-1 rounded mt-1">admin@aw3d.com / aw3d123</p>
          </div>
        </div>

        <div className="text-center mt-6">
          <a href="/" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">
            ← Voltar ao site
          </a>
        </div>
      </div>
    </div>
  )
}