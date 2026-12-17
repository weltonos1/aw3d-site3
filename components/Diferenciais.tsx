'use client'

import { Shield, Gem, Zap, Truck, RotateCcw, Award, Sparkles, CheckCircle } from 'lucide-react'

interface Diferencial {
  id: string
  icone: React.ComponentType<{ className?: string }>
  titulo: string
  descricao: string
  cor: 'cyan' | 'emerald'
  detalhes: string[]
}

const diferenciais: Diferencial[] = [
  {
    id: 'material',
    icone: Gem,
    titulo: 'Material PLA/PETG Premium',
    descricao: 'Filamentos de alta qualidade, cores vibrantes que não amarelam, resistência mecânica superior e acabamento liso direto da impressora.',
    cor: 'emerald',
    detalhes: ['PLA Premium (padrão)', 'PETG (resistência + flex)', 'ABS/ASA (alta temperatura)', 'TPU (flexível/borracha)'],
  },
  {
    id: 'acabamento',
    icone: Award,
    titulo: 'Acabamento Detalhado',
    descricao: 'Cada peça passa por lixamento progressivo, primer, pintura artística à mão com aerógrafo/pincel e verniz protetor UV.',
    cor: 'cyan',
    detalhes: ['Lixamento 200→400→800', 'Pintura artística custom', 'Verniz fosco/brilho', 'Efeitos metálicos/perolados'],
  },
  {
    id: 'personalizado',
    icone: Sparkles,
    titulo: '100% Personalizado',
    descricao: 'Modelagem 3D do zero, ajustes ilimitados no preview digital, protótipo físico opcional. Sua peça, do seu jeito.',
    cor: 'emerald',
    detalhes: ['Modelagem do zero', 'Preview 3D interativo', 'Revisões ilimitadas', 'Arquivo fonte incluso'],
  },
  {
    id: 'entrega',
    icone: Truck,
    titulo: 'Entrega Rápida & Segura',
    descricao: 'Produção em 5-10 dias úteis, embalagem reforçada com espuma/bolha, seguro incluso, rastreio em tempo real.',
    cor: 'cyan',
    detalhes: ['Postagem em 48h pós-aprovação', 'Embalagem anti-impacto', 'Seguro até R$ 3.000', 'WhatsApp com código de rastreio'],
  },
  {
    id: 'garantia',
    icone: Shield,
    titulo: 'Garantia & Suporte',
    descricao: 'Defeito de fabricação? A gente troca. Dúvida no uso? Suporte vitalício no WhatsApp. Sua satisfação é prioridade.',
    cor: 'emerald',
    detalhes: ['Troca por defeito de fábrica', 'Suporte WhatsApp vitalício', 'Guia de cuidados incluso', 'Ajuste de arquivo grátis'],
  },
  {
    id: 'tecnologia',
    icone: Zap,
    titulo: 'Tecnologia de Ponta',
    descricao: 'Impressoras CoreXY de alta velocidade, resolução 0.1mm, câmara aquecida, auto-nivelamento, filamento seco.',
    cor: 'cyan',
    detalhes: ['Resolução 0.1mm (100µm)', 'Velocidade 300mm/s+', 'Câmara 50-60°C', 'Secador de filamento integrado'],
  },
]

export function Diferenciais() {
  return (
    <section
      id="diferenciais"
      className="py-20 sm:py-28 lg:py-32 bg-surface/30"
      aria-labelledby="diferenciais-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            Por que escolher a AW3D
          </span>
          <h2 id="diferenciais-title" className="font-jakarta text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Diferenciais que
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              fazem a diferença
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Não é só imprimir. É cuidar de cada detalhe para sua peça chegar perfeita.
          </p>
        </div>

        {/* Grid de diferenciais */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list" aria-label="Diferenciais da AW3D">
          {diferenciais.map((diff, index) => (
            <DiferencialCard key={diff.id} diff={diff} index={index} />
          ))}
        </div>

        {/* Stats de confiança */}
        <div className="mt-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6" role="list" aria-label="Números da AW3D">
            <StatCard
              numero="500+"
              label="Projetos Entregues"
              icone={CheckCircle}
              cor="cyan"
            />
            <StatCard
              numero="98%"
              label="Clientes Satisfeitos"
              icone={Award}
              cor="emerald"
            />
            <StatCard
              numero="24h"
              label="Tempo Médio Resposta"
              icone={Zap}
              cor="cyan"
            />
            <StatCard
              numero="Brasil"
              label="Todo Território"
              icone={Truck}
              cor="emerald"
            />
          </div>
        </div>

        {/* Garantias extras */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4" role="list" aria-label="Garantias extras">
          {[
            { icone: RotateCcw, titulo: 'Ajuste de Arquivo Grátis', desc: 'Precisa mudar algo no STL? A gente ajusta sem custo extra.' },
            { icone: Shield, titulo: 'Troca Garantida', desc: 'Deu defeito de impressão? Reimprimimos e reenviamos por nossa conta.' },
            { icone: Award, titulo: 'Satisfação ou Reembolso', desc: 'Se não gostar do resultado final (raro), devolvemos seu dinheiro.' },
          ].map((garantia, i) => (
            <GarantiaCard key={i} {...garantia} />
          ))}
        </div>
      </div>
    </section>
  )
}

function DiferencialCard({ diff, index }: { diff: typeof diferenciais[0]; index: number }) {
  const corClasses: Record<'cyan' | 'emerald', string> = {
    cyan: 'from-cyan-400 to-cyan-500',
    emerald: 'from-emerald-400 to-emerald-500',
  }

  const borderClasses: Record<'cyan' | 'emerald', string> = {
    cyan: 'border-cyan-400/30 hover:border-cyan-400/50',
    emerald: 'border-emerald-400/30 hover:border-emerald-400/50',
  }

  const bgClasses: Record<'cyan' | 'emerald', string> = {
    cyan: 'bg-cyan-400/10 hover:bg-cyan-400/20',
    emerald: 'bg-emerald-400/10 hover:bg-emerald-400/20',
  }

  const iconBgClasses: Record<'cyan' | 'emerald', string> = {
    cyan: 'bg-cyan-400/20 text-cyan-400',
    emerald: 'bg-emerald-400/20 text-emerald-400',
  }

  const textoCor = diff.cor === 'cyan' ? 'text-cyan-400' : 'text-emerald-400'

  return (
    <article
      className={`relative group overflow-hidden rounded-2xl p-6 transition-all duration-500 ${bgClasses[diff.cor]} border ${borderClasses[diff.cor]}`}
      style={{ transitionDelay: `${index * 100}ms` }}
      role="listitem"
    >
      {/* Background glow animado */}
      <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `linear-gradient(135deg, ${diff.cor === 'cyan' ? 'rgba(0, 212, 255, 0.1)' : 'rgba(16, 185, 129, 0.1)'}, transparent)` }} aria-hidden="true" />

      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: `linear-gradient(90deg, ${diff.cor === 'cyan' ? '#00D4FF' : '#10B981'}, transparent)` }} aria-hidden="true" />

      <div className="relative z-10">
        {/* Ícone */}
        <div className={`w-14 h-14 rounded-xl ${iconBgClasses[diff.cor]} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
          <diff.icone className="w-7 h-7" aria-hidden="true" />
        </div>

        {/* Título */}
        <h3 className="font-jakarta text-xl font-bold text-white mb-3">{diff.titulo}</h3>

        {/* Descrição */}
        <p className="text-slate-300 mb-5 leading-relaxed">{diff.descricao}</p>

        {/* Detalhes */}
        <ul className="space-y-2" role="list">
          {diff.detalhes.map((detalhe, i) => (
            <li key={i} className="flex items-center gap-3 text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
              <svg className={`w-4 h-4 flex-shrink-0 ${textoCor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
              {detalhe}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

function StatCard({ numero, label, icone: Icon, cor }: { numero: string; label: string; icone: React.ComponentType<{ className?: string }>; cor: 'cyan' | 'emerald' }) {
  const corClasses: Record<'cyan' | 'emerald', string> = {
    cyan: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/30',
    emerald: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
  }

  return (
    <div className={`relative text-center p-6 rounded-2xl border ${corClasses[cor]} bg-surface/50`} role="listitem">
      <div className={`w-14 h-14 rounded-xl ${corClasses[cor]} flex items-center justify-center mx-auto mb-4`}>
        <Icon className="w-7 h-7" aria-hidden="true" />
      </div>
      <div className="font-jakarta text-4xl sm:text-5xl font-bold text-white mb-1">{numero}</div>
      <div className="text-slate-400 font-medium">{label}</div>
    </div>
  )
}

function GarantiaCard({ icone: Icon, titulo, desc }: { icone: React.ComponentType<{ className?: string }>; titulo: string; desc: string }) {
  return (
    <div className="relative p-5 bg-surface/50 border border-border/50 rounded-xl hover:border-emerald-400/50 hover:bg-emerald-400/5 transition-all" role="listitem">
      <div className="w-10 h-10 rounded-lg bg-emerald-400/10 text-emerald-400 flex items-center justify-center mb-3">
        <Icon className="w-5 h-5" aria-hidden="true" />
      </div>
      <h4 className="font-semibold text-white mb-1">{titulo}</h4>
      <p className="text-slate-400 text-sm">{desc}</p>
    </div>
  )
}