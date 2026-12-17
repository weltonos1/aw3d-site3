'use client'

import { ShoppingBag, MessageCircle, ArrowUp, Mail, MapPin, Clock, Shield, Truck, RotateCcw, Award } from 'lucide-react'
import { Logo } from './Logo'
import { CONFIG } from '@/data/produtos'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      {/* Botão Flutuante WhatsApp */}
      <a
        href={`https://wa.me/${CONFIG.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 group"
        aria-label="Falar no WhatsApp"
      >
        <div className="relative">
          {/* Pulse rings */}
          <div className="absolute -inset-2 bg-emerald-500/30 rounded-full animate-ping opacity-75" aria-hidden="true" />
          <div className="absolute -inset-4 bg-emerald-500/20 rounded-full animate-ping opacity-50" style={{ animationDelay: '0.5s' }} aria-hidden="true" />
          
          {/* Botão principal */}
          <button className="relative w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-glow-emerald hover:scale-110 transition-transform duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-background">
            <MessageCircle className="w-8 h-8 text-white" aria-hidden="true" />
            
            {/* Tooltip */}
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap bg-background px-3 py-2 rounded-lg text-sm font-medium text-white border border-border/50 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
              Falar no WhatsApp
            </span>
          </button>
        </div>
      </a>

      {/* Botão Voltar ao Topo */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 left-6 z-40 w-12 h-12 rounded-full bg-surface/80 border border-border/50 backdrop-blur flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all opacity-0 invisible group-hover:opacity-100 group-hover:visible"
        aria-label="Voltar ao topo"
      >
        <ArrowUp className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Rodapé */}
      <footer className="relative bg-background border-t border-border/50 pt-16 pb-8" role="contentinfo">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Coluna 1 - Marca */}
            <div className="lg:col-span-1">
              <Logo size="lg" className="mb-4" />
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Transformamos suas ideias em peças 3D reais. Impressão personalizada, colecionáveis, decoração e prototipagem com acabamento artístico.
              </p>
              
              {/* Redes sociais */}
              <div className="flex gap-3">
                <a
                  href={CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-surface/50 border border-border/50 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all"
                  aria-label={`Instagram ${CONFIG.instagram}`}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a
                  href={CONFIG.shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-surface/50 border border-border/50 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-400/50 transition-all"
                  aria-label="Loja na Shopee"
                >
                  <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                </a>
                <a
                  href={`https://wa.me/${CONFIG.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-surface/50 border border-border/50 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-400/50 transition-all"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Coluna 2 - Links Rápidos */}
            <div>
              <h4 className="font-jakarta font-bold text-white mb-4">Links Rápidos</h4>
              <nav aria-label="Navegação do rodapé">
                <ul className="space-y-3">
                  {[
                    { href: '#catalogo', label: 'Catálogo de Produtos' },
                    { href: '#como-funciona', label: 'Como Funciona' },
                    { href: '#personalizados', label: 'Projetos Personalizados' },
                    { href: '#diferenciais', label: 'Nossos Diferenciais' },
                    { href: '#contato', label: 'Contato & Orçamento' },
                  ].map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-slate-400 hover:text-cyan-400 transition-colors text-sm flex items-center gap-2 group"
                      >
                        <span className="w-1 h-1 rounded-full bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Coluna 3 - Categorias */}
            <div>
              <h4 className="font-jakarta font-bold text-white mb-4">Categorias</h4>
              <ul className="space-y-3">
                {[
                  { label: 'Geek & Colecionáveis', count: '6+' },
                  { label: 'Decoração', count: '6+' },
                  { label: 'Utilidades & Suportes', count: '6+' },
                  { label: 'Personalizados', count: '6+' },
                ].map((cat) => (
                  <li key={cat.label}>
                    <a
                      href={`#catalogo?categoria=${cat.label.toLowerCase().replace(/[^a-z]/g, '')}`}
                      className="flex items-center justify-between text-slate-400 hover:text-emerald-400 transition-colors text-sm group"
                    >
                      <span>{cat.label}</span>
                      <span className="text-xs text-slate-500 group-hover:text-emerald-400 transition-colors">{cat.count} produtos</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Coluna 4 - Contato */}
            <div>
              <h4 className="font-jakarta font-bold text-white mb-4">Contato</h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href={`https://wa.me/${CONFIG.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-slate-400 hover:text-emerald-400 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-400/10 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-400/20 transition-colors">
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">WhatsApp</p>
                      <p className="font-medium">(11) 95468-5492</p>
                    </div>
                  </a>
                </li>
                <li>
                  <a
                    href={CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-slate-400 hover:text-cyan-400 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400/20 transition-colors">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Instagram</p>
                      <p className="font-medium">{CONFIG.instagram}</p>
                    </div>
                  </a>
                </li>
                <li>
                  <a
                    href={CONFIG.shopeeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-slate-400 hover:text-emerald-400 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-400/10 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-400/20 transition-colors">
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Shopee</p>
                      <p className="font-medium">Loja Oficial</p>
                    </div>
                  </a>
                </li>
              </ul>

              {/* Horário */}
              <div className="mt-6 pt-6 border-t border-border/30">
                <div className="flex items-center gap-3 text-slate-400">
                  <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Horário de Atendimento</p>
                    <p className="font-medium text-sm">Seg-Sex: 9h-18h</p>
                    <p className="font-medium text-sm">Sáb: 10h-14h</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Linha divisória */}
          <div className="border-t border-border/30 mb-8" />

          {/* Bottom bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-slate-500 text-sm">
                © {new Date().getFullYear()} <span className="font-semibold text-white">{CONFIG.empresa}</span>. Todos os direitos reservados.
              </p>
              <p className="text-slate-600 text-xs mt-1">
                Desenvolvido com Next.js + Tailwind CSS • Impressão 3D no Brasil
              </p>
            </div>

            {/* Badges de confiança */}
            <div className="flex flex-wrap items-center justify-center gap-4" aria-label="Selos de confiança">
              <TrustBadge icone={Shield} text="Pagamento Seguro" />
              <TrustBadge icone={Truck} text="Entrega Garantida" />
              <TrustBadge icone={RotateCcw} text="Troca Fácil" />
              <TrustBadge icone={Award} text="Qualidade Premium" />
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

function TrustBadge({ icone: Icon, text }: { icone: React.ComponentType<{ className?: string }>; text: string }) {
  return (
    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-surface/50 border border-border/50 rounded-full text-xs text-slate-400">
      <Icon className="w-3 h-3 text-emerald-400" aria-hidden="true" />
      {text}
    </span>
  )
}