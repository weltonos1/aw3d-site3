import { getProducts, getCategories } from '@/lib/db/helpers'
import { formatarPreco, gerarLinkWhatsApp, CONFIG, produtos as staticProdutos } from '@/data/produtos'
import { ShoppingBag, Search, ChevronDown, Truck } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

// Mapear produtos do banco para formato do frontend
function mapProduct(p: any) {
  const categoryMap: Record<number, string> = { 1: 'geek', 2: 'decoracao', 3: 'utilidades', 4: 'personalizados' }
  return {
    id: p.id.toString(),
    nome: p.name,
    categoria: categoryMap[p.categoryId] || 'personalizados',
    preco: Number(p.price),
    descricao: p.shortDescription || p.description || '',
    imagem: (() => {
      try {
        const imgs = p.images || []
        return imgs[0] || `/produtos/${p.slug}.svg`
      } catch {
        return `/produtos/${p.slug}.svg`
      }
    })(),
    destaque: p.featured === true,
  }
}

// Fallback para produtos estáticos (usado durante build sem DB)
function mapStaticProduct(p: any) {
  return {
    id: p.id,
    nome: p.nome,
    categoria: p.categoria,
    preco: p.preco,
    descricao: p.descricao,
    imagem: p.imagem,
    destaque: p.destaque || false,
  }
}

export async function CatalogoServer() {
  let productsDB: any[] = []
  let categoriesDB: any[] = []
  
  try {
    productsDB = await getProducts({ active: true })
    categoriesDB = await getCategories()
  } catch (error) {
    console.warn('Database not available during build, using static data:', error)
  }
  
  // Usar dados do banco se disponíveis, senão dados estáticos
  const products = productsDB.length > 0 
    ? productsDB.map(mapProduct) 
    : staticProdutos.map(mapStaticProduct)
  
  // Categorias para filtro (combinando DB + static)
  const staticCategories = [
    { id: 'todos', label: 'Todos', icone: 'Grid' },
    { id: 'geek', label: 'Geek & Colecionáveis', icone: 'Gamepad2' },
    { id: 'decoracao', label: 'Decoração', icone: 'Home' },
    { id: 'utilidades', label: 'Utilidades & Suportes', icone: 'Wrench' },
    { id: 'personalizados', label: 'Personalizados', icone: 'Sparkles' },
  ]

  return (
    <section
      id="catalogo"
      className="py-20 sm:py-28 lg:py-32 bg-background"
      aria-labelledby="catalogo-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-sm font-medium mb-4">
            <Search className="w-4 h-4" aria-hidden="true" />
            Catálogo de Produtos
          </span>
          <h2 id="catalogo-title" className="font-jakarta text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Peças <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">prontas para impressão</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Escolha entre nossos modelos testados e aprovados ou use como inspiração para seu projeto personalizado.
          </p>
        </div>

        <div className="mb-10 space-y-4">
          <div className="relative max-w-md mx-auto sm:mx-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" aria-hidden="true" />
            <input
              type="search"
              placeholder="Buscar produto..."
              className="w-full pl-12 pr-4 py-3 bg-surface/50 border border-border/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all"
              aria-label="Buscar produtos"
              id="search-input"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Filtrar por categoria">
            {staticCategories.map((cat) => (
              <button
                key={cat.id}
                className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                  cat.id === 'todos'
                    ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-background shadow-glow-cyan'
                    : 'bg-surface/50 border border-border/50 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-400'
                }`}
                data-category={cat.id}
              >
                {cat.icone === 'Grid' && <Search className="w-4 h-4" />}
                {cat.icone === 'Gamepad2' && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                )}
                {cat.icone === 'Home' && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                )}
                {cat.icone === 'Wrench' && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                )}
                {cat.icone === 'Sparkles' && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L3 12l5.714-2.143L11 3z" /></svg>
                )}
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8 text-center sm:text-left text-slate-500 text-sm" id="results-count">
          {products.length} produto{products.length !== 1 ? 's' : ''} encontrado{products.length !== 1 ? 's' : ''}
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          role="list"
          aria-label="Produtos"
          id="products-grid"
        >
          {products.length === 0 ? (
            <div className="col-span-full text-center py-16">
              <Search className="w-12 h-12 mx-auto text-slate-600 mb-4" aria-hidden="true" />
              <h3 className="text-xl font-semibold text-slate-400 mb-2">Nenhum produto encontrado</h3>
              <p className="text-slate-500">Tente ajustar os filtros ou a busca</p>
            </div>
          ) : (
            products.map((produto) => (
              <ProductCardServer key={produto.id} produto={produto} />
            ))
          )}
        </div>

        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <BenefitIconServer icon={Truck} title="Envio Rápido" desc="Postagem em até 48h" />
          <BenefitIconServer icon={ShoppingBag} title="WhatsApp Direto" desc="Clique e peça sem cadastro" />
        </div>
      </div>

      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              const searchInput = document.getElementById('search-input');
              const categoryButtons = document.querySelectorAll('[data-category]');
              const productsGrid = document.getElementById('products-grid');
              const resultsCount = document.getElementById('results-count');
              
              let currentCategory = 'todos';
              let searchTerm = '';
              
              function filterProducts() {
                const cards = productsGrid.querySelectorAll('[data-product]');
                let visible = 0;
                
                cards.forEach(card => {
                  const category = card.getAttribute('data-category');
                  const name = card.getAttribute('data-name').toLowerCase();
                  
                  const matchesCategory = currentCategory === 'todos' || category === currentCategory;
                  const matchesSearch = name.includes(searchTerm.toLowerCase());
                  
                  if (matchesCategory && matchesSearch) {
                    card.style.display = '';
                    visible++;
                  } else {
                    card.style.display = 'none';
                  }
                });
                
                if (resultsCount) {
                  resultsCount.textContent = visible + ' produto' + (visible !== 1 ? 's' : '') + ' encontrado' + (visible !== 1 ? 's' : '');
                }
              }
              
              searchInput?.addEventListener('input', (e) => {
                searchTerm = e.target.value;
                filterProducts();
              });
              
              categoryButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                  categoryButtons.forEach(b => {
                    b.classList.remove('bg-gradient-to-r', 'from-cyan-400', 'to-emerald-400', 'text-background', 'shadow-glow-cyan');
                    b.classList.add('bg-surface/50', 'border', 'border-border/50', 'text-slate-300', 'hover:border-cyan-400/50', 'hover:text-cyan-400');
                  });
                  btn.classList.remove('bg-surface/50', 'border', 'border-border/50', 'text-slate-300', 'hover:border-cyan-400/50', 'hover:text-cyan-400');
                  btn.classList.add('bg-gradient-to-r', 'from-cyan-400', 'to-emerald-400', 'text-background', 'shadow-glow-cyan');
                  currentCategory = btn.getAttribute('data-category');
                  filterProducts();
                });
              });
            })();
          `}}
      />
    </section>
  )
}

function ProductCardServer({ produto }: { produto: any }) {
  const whatsappLink = gerarLinkWhatsApp({
    nome: produto.nome,
  } as any)

  return (
    <article
      className="group relative bg-surface/50 border border-border/50 rounded-2xl overflow-hidden transition-all duration-300 hover:border-cyan-400/50 hover:shadow-glow-cyan hover:scale-[1.02] flex flex-col"
      role="listitem"
      data-product={produto.id}
      data-category={produto.categoria}
      data-name={produto.nome}
    >
      {produto.destaque && (
        <div className="absolute top-3 left-3 z-10">
          <span className="px-2.5 py-1 bg-gradient-to-r from-emerald-500 to-emerald-600 text-background text-xs font-bold rounded-full flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L3 12l5.714-2.143L11 3z" /></svg>
            DESTAQUE
          </span>
        </div>
      )}

      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900">
        <Image
          src={produto.imagem}
          alt={produto.nome}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <div className="w-full">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/90 text-background text-sm font-semibold rounded-full">
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              Adicionar ao orçamento
            </span>
          </div>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-jakarta font-bold text-lg text-white line-clamp-1 flex-1 pr-2">
            {produto.nome}
          </h3>
          <span className="whitespace-nowrap bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full text-xs font-semibold border border-emerald-500/30">
            {formatarPreco(produto.preco)}
          </span>
        </div>

        <p className="text-slate-400 text-sm line-clamp-2 mb-4 flex-1">{produto.descricao}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          <span className="px-2 py-0.5 bg-cyan-400/10 text-cyan-300 text-xs rounded border border-cyan-400/20">
            {produto.categoria === 'geek' ? 'Geek & Colecionáveis' : produto.categoria === 'decoracao' ? 'Decoração' : produto.categoria === 'utilidades' ? 'Utilidades & Suportes' : 'Personalizados'}
          </span>
          <span className="px-2 py-0.5 bg-slate-700 text-slate-300 text-xs rounded border border-border">
            PLA/PETG Premium
          </span>
        </div>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-background font-semibold rounded-xl transition-all duration-300 hover:shadow-glow-emerald hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-background"
          aria-label={`Pedir ${produto.nome} no WhatsApp`}
        >
          <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
          <span>Pedir no WhatsApp</span>
        </a>
      </div>
    </article>
  )
}

function BenefitIconServer({ icon: Icon, title, desc }: { icon: React.ComponentType<{ className?: string }>; title: string; desc: string }) {
  return (
    <div className="group relative p-5 bg-surface/50 border border-border/50 rounded-xl hover:border-cyan-400/50 hover:bg-surface transition-all duration-300">
      <div className="relative w-12 h-12 mx-auto mb-4">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full opacity-0 group-hover:opacity-20 transition-opacity blur-xl" />
        <Icon className="relative w-6 h-6 mx-auto text-cyan-400 group-hover:text-emerald-400 transition-colors" aria-hidden="true" />
      </div>
      <h4 className="font-semibold text-center text-white mb-1">{title}</h4>
      <p className="text-slate-500 text-sm text-center">{desc}</p>
    </div>
  )
}