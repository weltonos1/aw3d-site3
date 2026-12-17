'use client'

import { Sparkles, PenTool, Box, Paintbrush, Heart, Award, MessageSquare, ArrowRight } from 'lucide-react'

interface ExemploPersonalizado {
  id: string
  titulo: string
  descricao: string
  icone: React.ComponentType<{ className?: string }>
  cor: 'cyan' | 'emerald'
  precoBase: string
  tags: string[]
}

const exemplosPersonalizados: ExemploPersonalizado[] = [
  {
    id: 'mini-vc',
    titulo: 'Mini-Você / Mini-Pet',
    descricao: 'Sua miniatura 15cm pintada à mão a partir de fotos. Presente único e emocionante.',
    icone: Heart,
    cor: 'emerald',
    precoBase: 'R$ 149,90',
    tags: ['Rosto + Corpo', 'Pintura Artística', 'Base Personalizada'],
  },
  {
    id: 'cosplay',
    titulo: 'Props & Acessórios Cosplay',
    descricao: 'Armas, armaduras, capacetes e acessórios leves e resistentes para convenções.',
    icone: Sparkles,
    cor: 'cyan',
    precoBase: 'A partir de R$ 199',
    tags: ['Leve (PLA/PETG)', 'Desmontável', 'Pronto para Pintar'],
  },
  {
    id: 'logo-empresa',
    titulo: 'Logos & Brindes Corporativos',
    descricao: 'Seu logo em 3D para recepção, stands de eventos ou brindes para equipe/clientes.',
    icone: Award,
    cor: 'emerald',
    precoBase: 'A partir de R$ 19,90/un',
    tags: ['Mín. 20 unidades', 'Cores da Marca', 'Embalagem Personalizada'],
  },
  {
    id: 'prototipo',
    titulo: 'Prototipagem Funcional',
    descricao: 'Peças técnicas, engrenagens, gabaritos, cases e protótipos para validação de produto.',
    icone: Box,
    cor: 'cyan',
    precoBase: 'A partir de R$ 79,90',
    tags: ['PLA/PETG/ABS/TPU', 'Tolerância 0.2mm', 'Até 20x20x20cm'],
  },
  {
    id: 'reposicao',
    titulo: 'Peças de Reposição',
    descricao: 'Reproduzimos peças quebradas ou fora de linha a partir da peça original ou fotos.',
    icone: PenTool,
    cor: 'emerald',
    precoBase: 'A partir de R$ 49,90',
    tags: ['Engenharia Reversa', 'Ajuste Garantido', 'Material Original'],
  },
  {
    id: 'arte',
    titulo: 'Arte & Decoração Exclusiva',
    descricao: 'Esculturas, luminárias, vasos, quadros 3D layered art e peças decorativas únicas.',
    icone: Paintbrush,
    cor: 'cyan',
    precoBase: 'A partir de R$ 89,90',
    tags: ['Design Exclusivo', 'Iluminação LED Opcional', 'Assinada pelo Artista'],
  },
]

export function Personalizados() {
  return (
    <section
      id="personalizados"
      className="py-20 sm:py-28 lg:py-32 bg-background"
      aria-labelledby="personalizados-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/30 text-emerald-300 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            Sob Encomenda Exclusiva
          </span>
          <h2 id="personalizados-title" className="font-jakarta text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Não achou o que procura?<br />
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Criamos do zero para você
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Da ideia ao objeto real. Modelagem 3D, impressão de alta precisão, acabamento artístico e entrega no seu endereço.
          </p>
        </div>

        {/* Grid de exemplos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16" role="list" aria-label="Exemplos de projetos personalizados">
          {exemplosPersonalizados.map((exemplo, index) => (
            <ExemploCard key={exemplo.id} exemplo={exemplo} index={index} />
          ))}
        </div>

        {/* Processo simplificado */}
        <div className="mb-16">
          <h3 className="font-jakarta text-2xl font-bold text-center text-white mb-10">
            Como funciona seu projeto personalizado
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" role="list">
            {[
              {
                passo: 1,
                titulo: 'Conversa & Briefing',
                desc: 'Você nos conta a ideia, manda referências, medidas, cores. A gente entende o projeto e sugere o melhor caminho.',
                icone: MessageSquare,
                cor: 'cyan' as const,
              },
              {
                passo: 2,
                titulo: 'Modelagem & Preview',
                desc: 'Criamos o modelo 3D e te enviamos renders + vídeo 360°. Você aprova ou pede ajustes (ilimitados até aprovar).',
                icone: PenTool,
                cor: 'emerald' as const,
              },
              {
                passo: 3,
                titulo: 'Produção & Entrega',
                desc: 'Imprimimos, fazemos acabamento/pintura, embalamos com carinho e enviamos com rastreio. Acompanhamos até chegar.',
                icone: Box,
                cor: 'cyan' as const,
              },
            ].map((item, i) => (
              <ProcessoCard key={i} {...item} />
            ))}
          </div>
        </div>

        {/* FAQ Rápido */}
        <div className="mb-16">
          <h3 className="font-jakarta text-2xl font-bold text-center text-white mb-10">
            Dúvidas frequentes
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {[
              { q: 'Preciso ter o arquivo 3D (STL)?', a: 'Não! A gente modela do zero a partir de fotos, desenhos ou sua descrição.' },
              { q: 'Qual o prazo de produção?', a: 'Modelagem: 1-3 dias. Impressão + acabamento: 3-7 dias. Total: 5-10 dias úteis típicos.' },
              { q: 'Posso ver o modelo antes de imprimir?', a: 'Sim! Enviamos preview 3D interativo (renders + vídeo 360°). Só imprimimos após sua aprovação.' },
              { q: 'Quais materiais vocês usam?', a: 'PLA Premium (padrão), PETG (mais resistente), ABS (alta temp), TPU (flexível), Resina (ultra detalhe).' },
              { q: 'Qual o tamanho máximo?', a: 'Impressoras FDM: 25x25x25cm. Resina: 20x12x20cm. Peças maiores fazemos em partes e montamos.' },
              { q: 'Fazem envio para todo Brasil?', a: 'Sim! Enviamos via Correios/Transportadora com seguro e código de rastreio.' },
            ].map((faq, i) => (
              <FAQItem key={i} {...faq} />
            ))}
          </div>
        </div>

        {/* CTA Final */}
        <div className="relative bg-gradient-to-br from-cyan-400/10 via-surface/50 to-emerald-400/10 border border-cyan-400/20 rounded-3xl p-8 sm:p-12 lg:p-16 overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-50" aria-hidden="true" />
          <div className="relative z-10 flex flex-col items-center text-center gap-6">
            <Sparkles className="w-10 h-10 text-cyan-400" aria-hidden="true" />
            <h3 className="font-jakarta text-3xl sm:text-4xl font-bold">
              Vamos tirar sua ideia do papel?
            </h3>
            <p className="text-slate-300 text-lg max-w-xl">
              Orçamento grátis, sem compromisso. Resposta rápida no WhatsApp.
            </p>
            <a
              href="https://wa.me/5511954685492?text=Ol%C3%A1%20AW3D%21%20Quero%20fazer%20um%20projeto%20personalizado."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-background font-semibold text-lg rounded-full transition-all hover:shadow-glow-emerald hover:scale-105"
            >
              <MessageSquare className="w-6 h-6" aria-hidden="true" />
              Falar no WhatsApp Agora
              <ArrowRight className="w-6 h-6" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function ExemploCard({ exemplo, index }: { exemplo: typeof exemplosPersonalizados[0]; index: number }) {
  const corClasses: Record<'cyan' | 'emerald', string> = {
    cyan: 'bg-cyan-400/10 border-cyan-400/30 text-cyan-400',
    emerald: 'bg-emerald-400/10 border-emerald-400/30 text-emerald-400',
  }

  return (
    <article className={`group relative ${corClasses[exemplo.cor]} border rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:border-cyan-400/50 flex flex-col`}>
      {/* Glow topo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-2 bg-gradient-to-r from-transparent via-current to-transparent rounded-b-full opacity-0 group-hover:opacity-100 transition-opacity blur" style={{ backgroundColor: (exemplo.cor as 'cyan' | 'emerald') === 'cyan' ? '#00D4FF' : '#10B981' }} aria-hidden="true" />

      {/* Ícone */}
      <div className={`relative w-14 h-14 rounded-xl ${corClasses[exemplo.cor]} flex items-center justify-center mb-4`}>
        <exemplo.icone className="w-7 h-7" aria-hidden="true" />
      </div>

      <h3 className="font-jakarta text-xl font-bold text-white mb-2">{exemplo.titulo}</h3>
      <p className="text-slate-300 text-sm mb-4 flex-1">{exemplo.descricao}</p>

      {/* Preço base */}
      <div className={`mb-4 px-4 py-2 rounded-xl ${corClasses[exemplo.cor].replace('border-', 'border-').replace('bg-', 'bg-')} text-center`}>
        <span className="font-jakarta text-lg font-bold">{exemplo.precoBase}</span>
      </div>

      {/* Tags */}
      <ul className="flex flex-wrap gap-2 mb-6" role="list">
        {exemplo.tags.map((tag, i) => (
          <li key={i} className="px-2.5 py-1 bg-slate-800/50 text-slate-300 text-xs rounded border border-border/50">
            {tag}
          </li>
        ))}
      </ul>

      {/* Botão */}
      <a
        href={`https://wa.me/5511954685492?text=${encodeURIComponent(`Olá AW3D! Tenho interesse em: ${exemplo.titulo}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-background font-semibold rounded-xl transition-all hover:shadow-glow-emerald"
      >
        <MessageSquare className="w-5 h-5" aria-hidden="true" />
        Pedir Orçamento
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
      </a>
    </article>
  )
}

function ProcessoCard({ passo, titulo, desc, icone: Icon, cor }: { passo: number; titulo: string; desc: string; icone: React.ComponentType<{ className?: string }>; cor: 'cyan' | 'emerald' }) {
  const corClasses: Record<'cyan' | 'emerald', string> = {
    cyan: 'bg-cyan-400/10 border-cyan-400/30 text-cyan-400',
    emerald: 'bg-emerald-400/10 border-emerald-400/30 text-emerald-400',
  }

  return (
    <div className={`relative ${corClasses[cor]} border rounded-2xl p-6 text-center`}>
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br font-jakarta font-bold text-xl flex items-center justify-center text-background shadow-lg">
        {passo}
      </div>
      <div className="mt-6">
        <div className={`w-14 h-14 rounded-xl ${corClasses[cor]} flex items-center justify-center mx-auto mb-4`}>
          <Icon className="w-7 h-7" aria-hidden="true" />
        </div>
        <h4 className="font-jakarta text-xl font-bold text-white mb-3">{titulo}</h4>
        <p className="text-slate-300 leading-relaxed">{desc}</p>
      </div>
    </div>
  )
}

function FAQItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group bg-surface/50 border border-border/50 rounded-xl p-6 transition-all hover:border-cyan-400/50">
      <summary className="flex items-start gap-3 cursor-pointer list-none text-white font-medium leading-relaxed">
        <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-cyan-400 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
        {q}
      </summary>
      <div className="mt-4 pt-4 border-t border-border/30 text-slate-400 leading-relaxed animate-in fade-in slide-in-from-top-2 duration-200">
        {a}
      </div>
    </details>
  )
}