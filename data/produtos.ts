export type Categoria = 'geek' | 'decoracao' | 'utilidades' | 'personalizados' | 'todos'

export interface Produto {
  id: string
  nome: string
  categoria: Exclude<Categoria, 'todos'>
  preco: number
  descricao: string
  imagem: string
  destaque?: boolean
}

// CONFIGURAÇÕES FÁCEIS DE EDITAR
export const CONFIG = {
  whatsapp: '5511954685492',
  instagram: '@Aw3d_criarem3d',
  instagramUrl: 'https://instagram.com/Aw3d_criarem3d',
  shopeeUrl: 'https://br.shp.ee/jQMxgobt',
  empresa: 'AW3D — Arte de criar em 3D',
} as const

// PRODUTOS - Edite aqui para adicionar/remover produtos
export const produtos: Produto[] = [
  // GEEK & COLECIONÁVEIS
  {
    id: 'groot',
    nome: 'Baby Groot Articulado',
    categoria: 'geek',
    preco: 89.90,
    descricao: 'Figura articulada do Baby Groot com 15cm, detalhes em alta resolução.',
    imagem: '/produtos/groot.svg',
    destaque: true,
  },
  {
    id: 'mandalorian',
    nome: 'Capacete Mandaloriano',
    categoria: 'geek',
    preco: 249.90,
    descricao: 'Réplica em escala 1:1 do capacete do Din Djarin, pronto para pintar.',
    imagem: '/produtos/mandalorian.svg',
    destaque: true,
  },
  {
    id: 'pikachu',
    nome: 'Pikachu 3D LED',
    categoria: 'geek',
    preco: 69.90,
    descricao: 'Pikachu com base LED integrada (bateria CR2032 inclusa), 12cm.',
    imagem: '/produtos/pikachu.svg',
  },
  {
    id: 'ironman',
    nome: 'Homem de Ferro Mark 85',
    categoria: 'geek',
    preco: 179.90,
    descricao: 'Busto detalhado do Mark 85 com 18cm, arquivo otimizado para impressão.',
    imagem: '/produtos/ironman.svg',
  },
  {
    id: 'dragon',
    nome: 'Dragão Articulado Flexível',
    categoria: 'geek',
    preco: 129.90,
    descricao: 'Dragão totalmente articulado impresso em uma peça (print-in-place), 25cm.',
    imagem: '/produtos/dragon.svg',
    destaque: true,
  },
  {
    id: 'stormtrooper',
    nome: 'Stormtrooper Helmet',
    categoria: 'geek',
    preco: 199.90,
    descricao: 'Capacete Stormtrooper em escala 1:1, peças separadas para fácil montagem.',
    imagem: '/produtos/stormtrooper.svg',
  },

  // DECORAÇÃO
  {
    id: 'lua',
    nome: 'Lua Flutuante Magnética',
    categoria: 'decoracao',
    preco: 189.90,
    descricao: 'Lua 3D com levitação magnética real e luz LED quente/fria, 15cm.',
    imagem: '/produtos/lua.svg',
    destaque: true,
  },
  {
    id: 'vaso-geometrico',
    nome: 'Vaso Geométrico Low Poly',
    categoria: 'decoracao',
    preco: 49.90,
    descricao: 'Conjunto de 3 vasos geométricos (P/M/G) para plantas suculentas.',
    imagem: '/produtos/vaso-geometrico.svg',
  },
  {
    id: 'luminaria-nuvem',
    nome: 'Luminária Nuvem RGB',
    categoria: 'decoracao',
    preco: 119.90,
    descricao: 'Luminária de mesa formato nuvem com controle remoto RGB 16 cores.',
    imagem: '/produtos/luminaria-nuvem.svg',
  },
  {
    id: 'relogio-engrenagem',
    nome: 'Relógio Engrenagens Steampunk',
    categoria: 'decoracao',
    preco: 89.90,
    descricao: 'Relógio de parede com engrenagens móveis funcionais, visual industrial.',
    imagem: '/produtos/relogio-engrenagem.svg',
  },
  {
    id: 'quadro-3d',
    nome: 'Quadro 3D Layered Art',
    categoria: 'decoracao',
    preco: 149.90,
    descricao: 'Arte em camadas iluminada (shadow box) com LED, tema personalizável.',
    imagem: '/produtos/quadro-3d.svg',
    destaque: true,
  },
  {
    id: 'porta-retrato',
    nome: 'Porta-Retrato Flutuante',
    categoria: 'decoracao',
    preco: 59.90,
    descricao: 'Porta-retrato magnético com levitação, para fotos 10x15cm.',
    imagem: '/produtos/porta-retrato.svg',
  },

  // UTILIDADES & SUPORTES
  {
    id: 'suporte-celular',
    nome: 'Suporte Celular Articulado',
    categoria: 'utilidades',
    preco: 39.90,
    descricao: 'Suporte de mesa com braço articulado 360°, compatível 4.7-7.2".',
    imagem: '/produtos/suporte-celular.svg',
  },
  {
    id: 'organizador-fios',
    nome: 'Organizador de Cabos Magnético',
    categoria: 'utilidades',
    preco: 29.90,
    descricao: 'Kit 6 peças magnéticas para organizar cabos na mesa/PC gamer.',
    imagem: '/produtos/organizador-fios.svg',
  },
  {
    id: 'suporte-headset',
    nome: 'Suporte Headset Gamer',
    categoria: 'utilidades',
    preco: 54.90,
    descricao: 'Suporte vertical com base pesada e passage-cabos integrado, design futurista.',
    imagem: '/produtos/suporte-headset.svg',
  },
  {
    id: 'carregador-inducao',
    nome: 'Base Carregamento por Indução',
    categoria: 'utilidades',
    preco: 79.90,
    descricao: 'Carregador sem fio 15W com LED ambiente ciano, compatível Qi.',
    imagem: '/produtos/carregador-inducao.svg',
  },
  {
    id: 'suporte-notebook',
    nome: 'Suporte Notebook Dobrável',
    categoria: 'utilidades',
    preco: 69.90,
    descricao: 'Suporte ergonômico 6 níveis de altura, alumínio + peças 3D, portátil.',
    imagem: '/produtos/suporte-notebook.svg',
  },
  {
    id: 'mouse-bungee',
    nome: 'Mouse Bungee com RGB',
    categoria: 'utilidades',
    preco: 49.90,
    descricao: 'Mouse bungee com braço flexível e iluminação RGB lateral.',
    imagem: '/produtos/mouse-bungee.svg',
  },

  // PERSONALIZADOS
  {
    id: 'mini-vc',
    nome: 'Mini-Você Personalizado',
    categoria: 'personalizados',
    preco: 149.90,
    descricao: 'Sua miniatura 15cm a partir de fotos (rosto + corpo), pintada à mão.',
    imagem: '/produtos/mini-vc.svg',
    destaque: true,
  },
  {
    id: 'logo-empresa',
    nome: 'Logo 3D para Empresas',
    categoria: 'personalizados',
    preco: 199.90,
    descricao: 'Logotipo da sua empresa em 3D (20cm), ideal para recepção/stands.',
    imagem: '/produtos/logo-empresa.svg',
  },
  {
    id: 'peca-reposicao',
    nome: 'Peça de Reposição Sob Medida',
    categoria: 'personalizados',
    preco: 79.90,
    descricao: 'Reproduzimos peças quebradas/perdidas a partir de foto ou peça original.',
    imagem: '/produtos/peca-reposicao.svg',
  },
  {
    id: 'prototipo',
    nome: 'Prototipagem Rápida',
    categoria: 'personalizados',
    preco: 299.90,
    descricao: 'Impressão de protótipos funcionais (PLA/PETG/ABS) até 20x20x20cm.',
    imagem: '/produtos/prototipo.svg',
  },
  {
    id: 'cosplay',
    nome: 'Acessórios Cosplay Custom',
    categoria: 'personalizados',
    preco: 349.90,
    descricao: 'Armas, armaduras e props para cosplay sob medida, leves e resistentes.',
    imagem: '/produtos/cosplay.svg',
    destaque: true,
  },
  {
    id: 'brinde-corporativo',
    nome: 'Brindes Corporativos 3D',
    categoria: 'personalizados',
    preco: 19.90,
    descricao: 'Miniaturas personalizadas para eventos/empresas (mín. 20 und, preço unit.).',
    imagem: '/produtos/brinde-corporativo.svg',
  },
]

// CATEGORIAS PARA FILTRO
export const categorias: { id: Categoria; label: string; icone: string }[] = [
  { id: 'todos', label: 'Todos', icone: 'Grid' },
  { id: 'geek', label: 'Geek & Colecionáveis', icone: 'Gamepad2' },
  { id: 'decoracao', label: 'Decoração', icone: 'Home' },
  { id: 'utilidades', label: 'Utilidades & Suportes', icone: 'Wrench' },
  { id: 'personalizados', label: 'Personalizados', icone: 'Sparkles' },
]

// FUNÇÃO AUXILIAR PARA GERAR LINK WHATSAPP
export function gerarLinkWhatsApp(produto: Produto): string {
  const mensagem = `Olá AW3D! Tenho interesse no produto: ${produto.nome}`
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`
}

// FUNÇÃO PARA FORMATAR PREÇO
export function formatarPreco(preco: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(preco)
}