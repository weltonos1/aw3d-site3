'use client'

import { ArrowRight, Sparkles, CheckCircle, Award } from 'lucide-react'
import { CONFIG } from '@/data/produtos'
import { HeroParticles } from './HeroParticles'

export function Hero() {
  const scrollToCatalogo = () => {
    const element = document.querySelector('#catalogo')
    if (element) element.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToWhatsApp = () => {
    window.open(`https://wa.me/${CONFIG.whatsapp}`, '_blank')
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden bg-mesh-gradient bg-grid-pattern" aria-labelledby="hero-title">
      {/* Partículas flutuantes de fundo - componente client-only para evitar erro de hidratação */}
      <HeroParticles />

      {/* Wireframe 3D animado central */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:block pointer-events-none" aria-hidden="true">
        <Wireframe3D />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Conteúdo textual */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-sm font-medium mb-6 animate-float">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Impressão 3D de Alta Precisão • Pintura Artística • Entrega Brasil</span>
            </div>

            {/* Título principal */}
            <h1
              id="hero-title"
              className="font-jakarta text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6 text-balance"
            >
              Transformamos ideias e
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-white to-emerald-400 bg-clip-text text-transparent">
                personagens em peças 3D reais
              </span>
            </h1>

            {/* Subtítulo */}
            <p className="text-lg sm:text-xl text-slate-300 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Acabamento de alta precisão, pintura com cores vibrantes e detalhes
              que impressionam. Do colecionável geek à peça funcional sob medida.
            </p>

            {/* Stats rápidos */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mb-10">
              <StatItem icon={Award} value="0.1mm" label="Precisão" />
              <StatItem icon={CheckCircle} value="PLA/PETG" label="Materiais Premium" />
              <StatItem icon={Sparkles} value="Pintura" label="Acabamento Artístico" />
            </div>

            {/* Botões CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={scrollToWhatsApp}
                className="group relative w-full sm:w-auto px-8 py-4 text-base font-semibold text-background bg-gradient-to-r from-emerald-500 via-emerald-600 to-emerald-500 rounded-full overflow-hidden transition-all duration-300 hover:shadow-glow-emerald hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-background"
                aria-label="Fazer orçamento no WhatsApp"
              >
                <span className="relative flex items-center justify-center gap-2 z-10">
                  Fazer Orçamento no WhatsApp
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
              </button>

              <button
                onClick={scrollToCatalogo}
                className="group relative w-full sm:w-auto px-8 py-4 text-base font-semibold text-cyan-400 bg-transparent border-2 border-cyan-400/50 rounded-full transition-all duration-300 hover:bg-cyan-400/10 hover:border-cyan-400 hover:shadow-glow-cyan hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-background"
                aria-label="Ver catálogo de produtos"
              >
                <span className="relative flex items-center justify-center gap-2 z-10">
                  Ver Catálogo
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </span>
              </button>
            </div>

            {/* Indicadores de confiança */}
            <div className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-slate-500">
              <TrustItem icon={CheckCircle} text="Orçamento grátis" />
              <TrustItem icon={CheckCircle} text="Revisão 3D antes de imprimir" />
              <TrustItem icon={CheckCircle} text="Envio seguro p/ todo Brasil" />
            </div>
          </div>

          {/* Visual 3D / Mockup */}
          <div className="relative">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Glow de fundo */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 via-transparent to-emerald-400/20 rounded-3xl blur-3xl animate-pulse" />
              
              {/* Card do produto em destaque */}
              <div className="relative z-10 bg-surface/50 border border-border/50 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-sm">
                <div className="aspect-square relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900">
                  {/* Placeholder da imagem do produto */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ProductMockup3D />
                  </div>
                  
                  {/* Badge destaque */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-emerald-500/90 text-background text-xs font-bold rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      DESTAQUE
                    </span>
                  </div>
                  
                  {/* Preço */}
                  <div className="absolute bottom-4 right-4">
                    <span className="px-4 py-2 bg-background/90 backdrop-blur text-emerald-400 text-lg font-bold rounded-xl border border-emerald-400/30">
                      R$ 149,90
                    </span>
                  </div>
                </div>
                
                {/* Info do produto */}
                <div className="mt-4 text-center">
                  <h3 className="font-jakarta text-xl font-bold mb-1">Mini-Você Personalizado</h3>
                  <p className="text-slate-400 text-sm mb-3">Sua miniatura 15cm pintada à mão</p>
                  <div className="flex items-center justify-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-emerald-400" /> PLA Premium</span>
                    <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-emerald-400" /> Pintura Artística</span>
                    <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-emerald-400" /> 7-10 dias</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Cards flutuantes de features */}
            <FloatingFeatureCard
              top="10%"
              right="-10%"
              icon={Award}
              title="Alta Definição"
              desc="Resolução 0.1mm"
              color="cyan"
            />
            <FloatingFeatureCard
              bottom="15%"
              left="-10%"
              icon={Sparkles}
              title="Cores Vibrantes"
              desc="Pintura artística"
              color="emerald"
            />
            <FloatingFeatureCard
              top="45%"
              right="-15%"
              icon={CheckCircle}
              title="Entrega Rápida"
              desc="Brasil inteiro"
              color="cyan"
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}

// Componentes auxiliares
function StatItem({ icon: Icon, value, label }: { icon: React.ComponentType<{ className?: string }>; value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex items-center gap-1.5 text-cyan-400">
        <Icon className="w-5 h-5" aria-hidden="true" />
      </div>
      <span className="font-jakarta text-xl font-bold text-white">{value}</span>
      <span className="text-xs text-slate-500">{label}</span>
    </div>
  )
}

function TrustItem({ icon: Icon, text }: { icon: React.ComponentType<{ className?: string }>; text: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <Icon className="w-4 h-4 text-emerald-400" aria-hidden="true" />
      <span>{text}</span>
    </div>
  )
}

function FloatingFeatureCard({ top, right, bottom, left, icon: Icon, title, desc, color }: {
  top?: string; right?: string; bottom?: string; left?: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string; desc: string; color: 'cyan' | 'emerald';
}) {
  const colorClasses = {
    cyan: 'bg-cyan-400/10 border-cyan-400/30 text-cyan-400',
    emerald: 'bg-emerald-400/10 border-emerald-400/30 text-emerald-400',
  }

  return (
    <div
      className={`absolute ${colorClasses[color]} border px-4 py-3 rounded-xl backdrop-blur shadow-lg animate-float text-center min-w-[160px]`}
      style={{ top, right, bottom, left }}
      aria-hidden="true"
    >
      <Icon className="w-6 h-6 mx-auto mb-2" />
      <p className="font-semibold text-sm">{title}</p>
      <p className="text-xs text-slate-400">{desc}</p>
    </div>
  )
}

function Wireframe3D() {
  return (
    <svg
      viewBox="0 0 300 300"
      className="w-72 h-72 animate-float"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wireframeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#10B981" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      
      {/* Cubo wireframe 3D rotativo */}
      <g className="animate-float" style={{ animationDuration: '8s' }}>
        {/* Face frontal */}
        <rect x="50" y="50" width="200" height="200" stroke="url(#wireframeGradient)" strokeWidth="1.5" fill="none" rx="8" />
        {/* Face superior */}
        <path d="M50 50 L100 20 L300 20 L250 50" stroke="url(#wireframeGradient)" strokeWidth="1.5" fill="none" opacity="0.7" />
        {/* Face lateral */}
        <path d="M250 50 L300 20 L300 220 L250 250" stroke="url(#wireframeGradient)" strokeWidth="1.5" fill="none" opacity="0.5" />
        {/* Linhas internas - malha poligonal */}
        <g stroke="url(#wireframeGradient)" strokeWidth="0.8" opacity="0.4">
          <line x1="50" y1="110" x2="250" y2="110" />
          <line x1="50" y1="170" x2="250" y2="170" />
          <line x1="110" y1="50" x2="110" y2="250" />
          <line x1="170" y1="50" x2="170" y2="250" />
          {/* Diagonais */}
          <line x1="50" y1="50" x2="250" y2="250" strokeDasharray="8,4" />
          <line x1="250" y1="50" x2="50" y2="250" strokeDasharray="8,4" />
        </g>
        {/* Vértices iluminados */}
        <g fill="#00D4FF">
          <circle cx="50" cy="50" r="3" className="animate-pulse-glow" />
          <circle cx="250" cy="50" r="3" className="animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
          <circle cx="250" cy="250" r="3" className="animate-pulse-glow" style={{ animationDelay: '1s' }} />
          <circle cx="50" cy="250" r="3" className="animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
          <circle cx="100" cy="20" r="3" fill="#10B981" className="animate-pulse-glow" style={{ animationDelay: '0.2s' }} />
          <circle cx="300" cy="20" r="3" fill="#10B981" className="animate-pulse-glow" style={{ animationDelay: '0.7s' }} />
          <circle cx="300" cy="220" r="3" fill="#10B981" className="animate-pulse-glow" style={{ animationDelay: '1.2s' }} />
          <circle cx="100" cy="250" r="3" fill="#10B981" className="animate-pulse-glow" style={{ animationDelay: '1.7s' }} />
        </g>
      </g>
      
      {/* Partículas orbitando */}
      <g>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle
            key={i}
            cx="150" cy="150" r="2"
            fill={i % 2 === 0 ? "#00D4FF" : "#10B981"}
            className="animate-float"
            style={{
              animationDuration: `${6 + i}s`,
              animationDelay: `${i * 0.8}s`,
              transformOrigin: '150px 150px',
            }}
          />
        ))}
      </g>
    </svg>
  )
}

function ProductMockup3D() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="productGlow" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#050B14" stopOpacity="0" />
        </radialGradient>
      </defs>
      
      {/* Glow central */}
      <circle cx="100" cy="60" r="80" fill="url(#productGlow)" />
      
      {/* Representação abstrata de uma figura 3D (mini-você) */}
      <g transform="translate(100, 110)">
        {/* Cabeça */}
        <ellipse cx="0" cy="-50" rx="22" ry="25" fill="none" stroke="#00D4FF" strokeWidth="2" opacity="0.8" />
        <ellipse cx="0" cy="-50" rx="18" ry="20" fill="none" stroke="#10B981" strokeWidth="1" opacity="0.5" />
        
        {/* Olhos */}
        <circle cx="-8" cy="-55" r="3" fill="#00D4FF" opacity="0.9" />
        <circle cx="8" cy="-55" r="3" fill="#10B981" opacity="0.9" />
        
        {/* Corpo */}
        <path d="M0 -25 Q-25 -10 -25 15 Q-25 35 0 45 Q25 35 25 15 Q25 -10 0 -25" 
              fill="none" stroke="#00D4FF" strokeWidth="2" opacity="0.8" />
        <path d="M0 -25 Q-20 -5 -20 20 Q-20 35 0 45 Q20 35 20 20 Q20 -5 0 -25" 
              fill="none" stroke="#10B981" strokeWidth="1" opacity="0.5" />
        
        {/* Braços */}
        <path d="M-25 0 Q-45 -5 -50 15" fill="none" stroke="#00D4FF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        <path d="M25 0 Q45 -5 50 15" fill="none" stroke="#00D4FF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        
        {/* Pernas */}
        <path d="M-10 45 Q-15 60 -10 80" fill="none" stroke="#00D4FF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        <path d="M10 45 Q15 60 10 80" fill="none" stroke="#00D4FF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        
        {/* Base */}
        <ellipse cx="0" cy="90" rx="30" ry="8" fill="none" stroke="#00D4FF" strokeWidth="1.5" opacity="0.6" strokeDasharray="4,4" />
      </g>
      
      {/* Malha poligonal decorativa ao redor */}
      <g stroke="#00D4FF" strokeWidth="0.5" opacity="0.2">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <line
            key={angle}
            x1="100" y1="100"
            x2={100 + Math.cos(angle * Math.PI / 180) * 120}
            y2={100 + Math.sin(angle * Math.PI / 180) * 120}
          />
        ))}
      </g>
    </svg>
  )
}