'use client'

import { ArrowRight, FileText, CheckCircle, Package, MessageSquare, Sparkles, Loader2 } from 'lucide-react'

interface Passo {
  numero: string
  titulo: string
  descricao: string
  icone: React.ComponentType<{ className?: string }>
  cor: 'cyan' | 'emerald'
  detalhes: string[]
}

const passos: Passo[] = [
  {
    numero: '01',
    titulo: 'Envie sua ideia',
    descricao: 'Mande referências, fotos, sketches ou arquivos STL/OBJ pelo WhatsApp. Não tem arquivo? Descreva sua ideia que a gente modela para você.',
    icone: MessageSquare,
    cor: 'cyan',
    detalhes: ['Fotos de referência', 'Arquivos STL/OBJ', 'Desenhos/esboços', 'Apenas a ideia na cabeça'],
  },
  {
    numero: '02',
    titulo: 'Aprovação & Orçamento',
    descricao: 'Criamos a modelagem 3D e enviamos preview (renders + vídeo 360°). Você aprova tamanho, cor, material e recebe o orçamento final sem compromisso.',
    icone: CheckCircle,
    cor: 'emerald',
    detalhes: ['Preview 3D interativo', 'Definição de escala', 'Escolha de cor/material', 'Orçamento transparente'],
  },
  {
    numero: '03',
    titulo: 'Impressão & Envio',
    descricao: 'Imprimimos com PLA/PETG premium, fazemos acabamento e pintura artística. Embalamos com cuidado e enviamos com rastreio para todo Brasil.',
    icone: Package,
    cor: 'cyan',
    detalhes: ['Impressão alta resolução', 'Acabamento e pintura', 'Embalagem reforçada', 'Código de rastreio'],
  },
]

interface DiferencaCard {
  icone: React.ComponentType<{ className?: string }>
  titulo: string
  desc: string
  cor: 'cyan' | 'emerald'
}

const diferencaCards: DiferencaCard[] = [
  {
    icone: Sparkles,
    titulo: 'Material Premium',
    desc: 'PLA/PETG de alta resistência, cores vibrantes e acabamento que não amarela com o tempo.',
    cor: 'emerald',
  },
  {
    icone: CheckCircle,
    titulo: 'Acabamento Detalhado',
    desc: 'Lixamento, primer, pintura artística à mão e verniz protetor. Cada peça é única.',
    cor: 'cyan',
  },
  {
    icone: Loader2,
    titulo: 'Peças Personalizadas',
    desc: 'Modelagem 3D do zero, ajustes ilimitados no preview, protótipo físico se necessário.',
    cor: 'emerald',
  },
  {
    icone: Package,
    titulo: 'Entrega Rápida',
    desc: 'Produção em 5-10 dias úteis + envio expresso. Acompanhamento por WhatsApp.',
    cor: 'cyan',
  },
]

export function ComoFunciona() {
  return (
    <section
      id="como-funciona"
      className="py-20 sm:py-28 lg:py-32 bg-surface/30"
      aria-labelledby="como-funciona-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/30 text-emerald-300 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            Processo Simples
          </span>
          <h2 id="como-funciona-title" className="font-jakarta text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Sua ideia em 3D em <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">3 passos</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Sem burocracia, sem pedido mínimo. Você fala o que quer, a gente faz acontecer.
          </p>
        </div>

        {/* Timeline dos 3 passos */}
        <div className="relative mb-20">
          {/* Linha central */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400/30 via-emerald-400/30 to-cyan-400/30 -translate-x-1/2" aria-hidden="true" />

          <div className="space-y-12 lg:space-y-16">
            {passos.map((passo, index) => (
              <PassoItem
                key={passo.numero}
                passo={passo}
                index={index}
                isLast={index === passos.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Diferenciais */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" aria-labelledby="diferenciais-title">
          <h3 id="diferenciais-title" className="sr-only">Diferenciais AW3D</h3>
          {diferencaCards.map((diff, i) => (
            <DiferencialCard key={i} {...diff} />
          ))}
        </div>

        {/* CTA Final */}
        <div className="mt-16 text-center">
          <a
            href={`https://wa.me/${5511954685492}?text=${encodeURIComponent('Olá AW3D! Quero fazer um projeto personalizado.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-background font-semibold text-lg rounded-full transition-all hover:shadow-glow-emerald hover:scale-105"
          >
            <MessageSquare className="w-6 h-6" aria-hidden="true" />
            Começar Meu Projeto Personalizado
            <ArrowRight className="w-6 h-6" aria-hidden="true" />
          </a>
          <p className="mt-4 text-slate-500 text-sm">Orçamento grátis • Sem compromisso • Resposta em minutos</p>
        </div>
      </div>
    </section>
  )
}

function PassoItem({ passo, index, isLast }: { passo: typeof passos[0]; index: number; isLast: boolean }) {
  const isEven = index % 2 === 0
  const corClasses: Record<'cyan' | 'emerald', string> = {
    cyan: 'bg-cyan-400/10 border-cyan-400/30 text-cyan-400',
    emerald: 'bg-emerald-400/10 border-emerald-400/30 text-emerald-400',
  }

  return (
    <div className={`relative flex flex-col lg:flex-row ${isEven ? 'lg:flex-row-reverse' : ''} gap-8 items-start`}>
      {/* Card do passo */}
      <div className={`relative flex-1 max-w-xl ${corClasses[passo.cor]} border p-6 rounded-2xl backdrop-blur-sm`}>
        {/* Número do passo */}
        <div className="absolute -top-3 -right-3 lg:-left-3 lg:-right-auto w-12 h-12 rounded-full bg-gradient-to-br font-jakarta font-bold text-xl flex items-center justify-center text-background shadow-lg z-10">
          {passo.numero}
        </div>

        {/* Ícone */}
        <div className="mb-4">
          <div className={`w-14 h-14 rounded-xl ${corClasses[passo.cor]} flex items-center justify-center`}>
            <passo.icone className="w-7 h-7" aria-hidden="true" />
          </div>
        </div>

        {/* Conteúdo */}
        <h3 className="font-jakarta text-2xl font-bold text-white mb-3">{passo.titulo}</h3>
        <p className="text-slate-300 mb-5 leading-relaxed">{passo.descricao}</p>

        {/* Detalhes */}
        <ul className="space-y-2" role="list">
          {passo.detalhes.map((detalhe, i) => (
            <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${corClasses[passo.cor].replace('bg-', '').replace('border-', '').replace('text-', 'bg-')}`} aria-hidden="true" />
              {detalhe}
            </li>
          ))}
        </ul>
      </div>

      {/* Visual ilustrativo */}
      <div className={`relative flex-1 max-w-xl ${isEven ? 'lg:order-first' : ''}`}>
        <PassoVisual passo={passo} index={index} cor={passo.cor} />
      </div>
    </div>
  )
}

function PassoVisual({ passo, index, cor }: { passo: typeof passos[0]; index: number; cor: string }) {
  const visuals = [
    // Passo 1: Referência -> Modelagem
    (
      <svg viewBox="0 0 300 300" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="step1Grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        {/* Foto de referência (esquerda) */}
        <rect x="20" y="40" width="100" height="120" rx="8" fill="url(#step1Grad)" opacity="0.3" stroke="#00D4FF" strokeWidth="2" strokeDasharray="8,4" />
        <text x="70" y="115" textAnchor="middle" fill="#00D4FF" fontSize="12" fontFamily="monospace">📸 Foto/Referência</text>
        {/* Seta transformação */}
        <path d="M140 100 L180 100" stroke="#00D4FF" strokeWidth="2" markerEnd="url(#arrow)" opacity="0.7" />
        <defs>
          <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth">
            <path d="M0,0 L0,6 L9,3 z" fill="#00D4FF" />
          </marker>
        </defs>
        {/* Modelo 3D (direita) */}
        <g transform="translate(200, 100)">
          {/* Wireframe de um personagem simples */}
          <circle cx="0" cy="-50" r="20" fill="none" stroke="#00D4FF" strokeWidth="1.5" opacity="0.8" />
          <ellipse cx="0" cy="10" rx="30" ry="40" fill="none" stroke="#10B981" strokeWidth="1.5" opacity="0.6" />
          <line x1="-30" y1="10" x2="30" y2="10" stroke="#00D4FF" strokeWidth="1" opacity="0.5" />
          <line x1="0" y1="-50" x2="0" y2="50" stroke="#10B981" strokeWidth="1" opacity="0.5" />
          {/* Malha poligonal */}
          <g stroke="#00D4FF" strokeWidth="0.5" opacity="0.3">
            <line x1="-30" y1="-30" x2="30" y2="30" />
            <line x1="30" y1="-30" x2="-30" y2="30" />
          </g>
        </g>
        <text x="250" y="180" textAnchor="middle" fill="#10B981" fontSize="12" fontFamily="monospace">🎯 Modelo 3D</text>
      </svg>
    ),
    // Passo 2: Preview e Aprovação
    (
      <svg viewBox="0 0 300 300" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="step2Grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        {/* Tela do celular/computador */}
        <rect x="50" y="30" width="200" height="240" rx="16" fill="#050B14" stroke="#10B981" strokeWidth="2" />
        <rect x="50" y="30" width="200" height="16" rx="16" fill="#10B981" opacity="0.3" />
        {/* Preview 3D rotativo */}
        <g transform="translate(150, 150)">
          {/* Cubo wireframe representando o preview */}
          <rect x="-50" y="-50" width="100" height="100" fill="none" stroke="url(#step2Grad)" strokeWidth="2" rx="4" />
          <path d="M-50 -50 L-20 -20 M50 -50 L20 -20 M-50 50 L-20 20 M50 50 L20 20" stroke="#10B981" strokeWidth="1.5" opacity="0.7" />
          {/* Linhas de malha */}
          <g stroke="#00D4FF" strokeWidth="0.5" opacity="0.4">
            <line x1="-50" y1="-10" x2="50" y2="-10" />
            <line x1="-50" y1="30" x2="50" y2="30" />
            <line x1="-10" y1="-50" x2="-10" y2="50" />
            <line x1="30" y1="-50" x2="30" y2="50" />
          </g>
        </g>
        {/* Botões de aprovação */}
        <rect x="70" y="220" width="80" height="36" rx="8" fill="#10B981" opacity="0.3" stroke="#10B981" strokeWidth="1.5" />
        <text x="110" y="243" textAnchor="middle" fill="#10B981" fontSize="11" fontFamily="monospace">✅ Aprovar</text>
        <rect x="150" y="220" width="80" height="36" rx="8" fill="#00D4FF" opacity="0.3" stroke="#00D4FF" strokeWidth="1.5" />
        <text x="190" y="243" textAnchor="middle" fill="#00D4FF" fontSize="11" fontFamily="monospace">🔄 Ajustar</text>
      </svg>
    ),
    // Passo 3: Impressão e Envio
    (
      <svg viewBox="0 0 300 300" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="step3Grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        {/* Impressora 3D */}
        <g transform="translate(80, 100)">
          {/* Base da impressora */}
          <rect x="-40" y="60" width="80" height="10" rx="2" fill="#1E293B" stroke="#00D4FF" strokeWidth="1.5" />
          {/* Colunas */}
          <rect x="-35" y="10" width="8" height="50" rx="2" fill="#1E293B" stroke="#00D4FF" strokeWidth="1" />
          <rect x="27" y="10" width="8" height="50" rx="2" fill="#1E293B" stroke="#00D4FF" strokeWidth="1" />
          {/* Topo */}
          <rect x="-45" y="10" width="90" height="8" rx="2" fill="#1E293B" stroke="#00D4FF" strokeWidth="1" />
          {/* Extrusor */}
          <rect x="-15" y="20" width="30" height="35" rx="3" fill="#0A1628" stroke="#10B981" strokeWidth="1.5" />
          <circle cx="0" cy="55" r="6" fill="#10B981" opacity="0.8" />
          {/* Filamento */}
          <path d="M0 -20 Q-30 -40 -40 -30" stroke="#10B981" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.7" />
        </g>
        {/* Peça sendo impressa (camadas) */}
        <g transform="translate(200, 150)">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <ellipse
              key={i}
              cx="0" cy={-60 + i * 8}
              rx={25 - i * 2}
              ry={4}
              fill="url(#step3Grad)"
              opacity={0.6 + i * 0.05}
              stroke="#00D4FF"
              strokeWidth="0.5"
            />
          ))}
        </g>
        {/* Caixa de envio */}
        <g transform="translate(150, 220)">
          <path d="M-50 0 L-30 -20 L30 -20 L50 0 L30 20 L-30 20 Z" fill="none" stroke="#00D4FF" strokeWidth="2" opacity="0.7" />
          <path d="M-30 -20 L-30 20 M30 -20 L30 20" stroke="#00D4FF" strokeWidth="1.5" opacity="0.5" strokeDasharray="4,4" />
          <text x="0" y="35" textAnchor="middle" fill="#10B981" fontSize="11" fontFamily="monospace">📦 Enviado com rastreio</text>
        </g>
      </svg>
    ),
  ]

  return (
    <div className="relative w-full aspect-square max-w-md mx-auto">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-transparent to-emerald-400/5 rounded-2xl blur-3xl" aria-hidden="true" />
      <div className="relative bg-surface/30 border border-border/30 rounded-2xl p-4 backdrop-blur-sm">
        {visuals[index]}
      </div>
    </div>
  )
}

function DiferencialCard({ icone: Icon, titulo, desc, cor }: { icone: React.ComponentType<{ className?: string }>; titulo: string; desc: string; cor: 'cyan' | 'emerald' }) {
  const corClasses: Record<'cyan' | 'emerald', string> = {
    cyan: 'bg-cyan-400/10 border-cyan-400/30 text-cyan-400',
    emerald: 'bg-emerald-400/10 border-emerald-400/30 text-emerald-400',
  }

  return (
    <div className={`group relative p-6 ${corClasses[cor]} border rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${cor === 'cyan' ? 'from-cyan-400/5' : 'from-emerald-400/5'} to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity`} aria-hidden="true" />
      <div className="relative z-10">
        <div className={`w-12 h-12 rounded-xl ${corClasses[cor]} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
          <Icon className="w-6 h-6" aria-hidden="true" />
        </div>
        <h4 className="font-jakarta text-xl font-bold text-white mb-2">{titulo}</h4>
        <p className="text-slate-400 leading-relaxed">{desc}</p>
      </div>
    </div>
  )
}