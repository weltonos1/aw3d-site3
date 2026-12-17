import { neon } from '@neondatabase/serverless'
import { drizzle } from 'drizzle-orm/neon-http'
import { categories, products, settings, users } from '../lib/db/schema'
import bcrypt from 'bcryptjs'
import { produtos as staticProdutos } from '../data/produtos'

if (!process.env.DATABASE_URL) {
  console.error('❌ DATABASE_URL não definido')
  process.exit(1)
}

const sql = neon(process.env.DATABASE_URL)
const db = drizzle(sql)

const categoryMap: Record<string, number> = {
  geek: 1,
  decoracao: 2,
  utilidades: 3,
  personalizados: 4,
}

async function seed() {
  console.log('🌱 Iniciando seed do banco de dados...')

  // 1. Categorias
  console.log('📂 Inserindo categorias...')
  const defaultCategories = [
    { name: 'Geek & Colecionáveis', slug: 'geek', description: 'Action figures, capacetes, colecionáveis', icon: 'Gamepad2', orderIndex: 1 },
    { name: 'Decoração', slug: 'decoracao', description: 'Vasos, luminárias, quadros 3D, decoração', icon: 'Home', orderIndex: 2 },
    { name: 'Utilidades & Suportes', slug: 'utilidades', description: 'Suportes, organizadores, acessórios funcionais', icon: 'Wrench', orderIndex: 3 },
    { name: 'Personalizados', slug: 'personalizados', description: 'Mini-você, logos 3D, peças sob medida', icon: 'Sparkles', orderIndex: 4 },
  ]

  for (const cat of defaultCategories) {
    await db.insert(categories).values(cat).onConflictDoNothing()
  }
  console.log('✅ Categorias inseridas')

  // 2. Admin User
  console.log('👤 Inserindo admin...')
  const hash = await bcrypt.hash('aw3d123', 10)
  await db.insert(users).values({
    email: 'admin@aw3d.com',
    passwordHash: hash,
    name: 'Administrador AW3D',
    role: 'admin',
  }).onConflictDoNothing()
  console.log('✅ Admin inserido (admin@aw3d.com / aw3d123)')

  // 3. Settings
  console.log('⚙️ Inserindo configurações...')
  const defaultSettings = [
    { key: 'site_name', value: 'AW3D — Arte de criar em 3D', description: 'Nome do site' },
    { key: 'whatsapp', value: '5511954685492', description: 'WhatsApp para pedidos' },
    { key: 'instagram_url', value: 'https://instagram.com/Aw3d_criarem3d', description: 'URL do Instagram' },
    { key: 'shopee_url', value: 'https://br.shp.ee/jQMxgobt', description: 'URL da Shopee' },
    { key: 'currency', value: 'BRL', description: 'Moeda' },
    { key: 'shipping_free_threshold', value: '299.90', description: 'Frete grátis acima de' },
  ]

  for (const setting of defaultSettings) {
    await db.insert(settings).values(setting).onConflictDoNothing()
  }
  console.log('✅ Configurações inseridas')

  // 4. Produtos
  console.log('📦 Inserindo produtos...')
  let inserted = 0
  for (const prod of staticProdutos) {
    const categoryId = categoryMap[prod.categoria] || 1
    const slug = prod.id
    const images = [prod.imagem]
    const tags = [prod.categoria]

    await db.insert(products).values({
      name: prod.nome,
      slug,
      description: prod.descricao,
      shortDescription: prod.descricao,
      price: prod.preco.toString(),
      compareAtPrice: null,
      categoryId,
      images,
      featured: prod.destaque || false,
      active: true,
      stock: 100,
      sku: `AW3D-${slug.toUpperCase()}`,
      weight: null,
      dimensions: null,
      material: 'PLA/PETG Premium',
      color: null,
      tags,
      seoTitle: prod.nome,
      seoDescription: prod.descricao,
    }).onConflictDoNothing()
    inserted++
  }
  console.log(`✅ ${inserted} produtos inseridos`)

  console.log('\n🎉 Seed concluído com sucesso!')
  console.log('\n📋 Resumo:')
  console.log('   - 4 categorias')
  console.log('   - 1 admin (admin@aw3d.com / aw3d123)')
  console.log('   - 6 configurações')
  console.log(`   - ${inserted} produtos`)
}

seed().catch((err) => {
  console.error('❌ Erro no seed:', err)
  process.exit(1)
})