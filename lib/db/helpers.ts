import { db } from './index'
import { eq, desc, and, ilike, sql } from 'drizzle-orm'
import { products, categories, orders, settings, users, type Product, type Category, type Order, type Setting, type User } from './schema'

// Category helpers
export async function getCategories(): Promise<Category[]> {
  return db.select().from(categories).orderBy(categories.orderIndex)
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  const result = await db.select().from(categories).where(eq(categories.slug, slug)).limit(1)
  return result[0]
}

export async function getCategoryById(id: number): Promise<Category | undefined> {
  const result = await db.select().from(categories).where(eq(categories.id, id)).limit(1)
  return result[0]
}

export async function createCategory(data: Omit<Category, 'id' | 'createdAt'>): Promise<{ lastInsertRowid: number }> {
  const result = await db.insert(categories).values(data).returning({ id: categories.id })
  return { lastInsertRowid: result[0]?.id || 0 }
}

export async function updateCategory(id: number, data: Partial<Omit<Category, 'id' | 'createdAt'>>): Promise<{ changes: number }> {
  const result = await db.update(categories).set(data).where(eq(categories.id, id))
  return { changes: result.rowCount || 0 }
}

export async function deleteCategory(id: number): Promise<{ changes: number }> {
  const result = await db.delete(categories).where(eq(categories.id, id))
  return { changes: result.rowCount || 0 }
}

// Product helpers
export interface GetProductsOptions {
  category?: string
  featured?: boolean
  active?: boolean
  limit?: number
  offset?: number
  search?: string
}

export async function getProducts(options: GetProductsOptions = {}): Promise<Product[]> {
  const conditions = []

  if (options.category) {
    const cat = await getCategoryBySlug(options.category)
    if (cat) conditions.push(eq(products.categoryId, cat.id))
  }
  if (options.featured) conditions.push(eq(products.featured, true))
  if (options.active !== undefined) conditions.push(eq(products.active, options.active))
  if (options.search) conditions.push(ilike(products.name, `%${options.search}%`))

  const query = db.select().from(products).where(and(...conditions)).orderBy(desc(products.createdAt))

  if (options.limit) query.limit(options.limit)
  if (options.offset) query.offset(options.offset)

  return query
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const result = await db.select().from(products).where(eq(products.slug, slug)).limit(1)
  return result[0]
}

export async function getProductById(id: number): Promise<Product | undefined> {
  const result = await db.select().from(products).where(eq(products.id, id)).limit(1)
  return result[0]
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  return db.select().from(products).where(and(eq(products.featured, true), eq(products.active, true))).orderBy(desc(products.createdAt)).limit(limit)
}

export async function getProductsCount(): Promise<number> {
  const result = await db.select({ count: sql<number>`count(*)` }).from(products)
  return result[0]?.count || 0
}

export async function createProduct(data: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<{ lastInsertRowid: number }> {
  const result = await db.insert(products).values(data).returning({ id: products.id })
  return { lastInsertRowid: result[0]?.id || 0 }
}

export async function updateProduct(id: number, data: Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt'>>): Promise<{ changes: number }> {
  const result = await db.update(products).set({ ...data, updatedAt: new Date() }).where(eq(products.id, id))
  return { changes: result.rowCount || 0 }
}

export async function deleteProduct(id: number): Promise<{ changes: number }> {
  const result = await db.delete(products).where(eq(products.id, id))
  return { changes: result.rowCount || 0 }
}

// Order helpers
export async function getOrders(options?: { status?: string; limit?: number; offset?: number }): Promise<Order[]> {
  const conditions = []
  if (options?.status) conditions.push(eq(orders.status, options.status as any))

  const query = db.select().from(orders).where(and(...conditions)).orderBy(desc(orders.createdAt))

  if (options?.limit) query.limit(options.limit)
  if (options?.offset) query.offset(options.offset)

  return query
}

export async function getOrderById(id: number): Promise<Order | undefined> {
  const result = await db.select().from(orders).where(eq(orders.id, id)).limit(1)
  return result[0]
}

export async function getOrderByNumber(orderNumber: string): Promise<Order | undefined> {
  const result = await db.select().from(orders).where(eq(orders.orderNumber, orderNumber)).limit(1)
  return result[0]
}

export async function createOrder(data: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order> {
  const result = await db.insert(orders).values(data).returning()
  return result[0]
}

export async function updateOrder(id: number, data: Partial<Omit<Order, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Order | undefined> {
  const result = await db.update(orders).set({ ...data, updatedAt: new Date() }).where(eq(orders.id, id)).returning()
  return result[0]
}

export async function getOrdersCount(): Promise<number> {
  const result = await db.select({ count: sql<number>`count(*)` }).from(orders)
  return result[0]?.count || 0
}

export async function getOrdersStats() {
  const total = await getOrdersCount()
  const statuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'] as const
  const counts = await Promise.all(
    statuses.map(status => db.select({ count: sql<number>`count(*)` }).from(orders).where(eq(orders.status, status)))
  )
  const revenueResult = await db.select({ total: sql<number>`coalesce(sum(${orders.total}), 0)` }).from(orders).where(eq(orders.paymentStatus, 'paid'))

  return {
    total,
    pending: counts[0][0]?.count || 0,
    confirmed: counts[1][0]?.count || 0,
    processing: counts[2][0]?.count || 0,
    shipped: counts[3][0]?.count || 0,
    delivered: counts[4][0]?.count || 0,
    revenue: revenueResult[0]?.total || 0,
  }
}

// User helpers
export async function getUserByEmail(email: string): Promise<User | undefined> {
  const result = await db.select().from(users).where(eq(users.email, email)).limit(1)
  return result[0]
}

export async function getUserById(id: number): Promise<User | undefined> {
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1)
  return result[0]
}

// Settings helpers
export async function getSetting(key: string): Promise<Setting | undefined> {
  const result = await db.select().from(settings).where(eq(settings.key, key)).limit(1)
  return result[0]
}

export async function getSettings(): Promise<Setting[]> {
  return db.select().from(settings)
}

export async function setSetting(key: string, value: string, description?: string): Promise<Setting> {
  const result = await db.insert(settings).values({ key, value, description }).onConflictDoUpdate({ target: settings.key, set: { value, description } }).returning()
  return result[0]
}

// Utility: generate slug
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// Utility: generate order number
export function generateOrderNumber(): string {
  const date = new Date()
  const year = date.getFullYear().toString().slice(-2)
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  return `AW${year}${month}${day}${random}`
}

// Seed function for initial data
export async function seedDatabase() {
  // Categories
  const defaultCategories = [
    { name: 'Geek & Colecionáveis', slug: 'geek', description: 'Action figures, capacetes, colecionáveis', icon: 'Gamepad2', orderIndex: 1 },
    { name: 'Decoração', slug: 'decoracao', description: 'Vasos, luminárias, quadros 3D, decoração', icon: 'Home', orderIndex: 2 },
    { name: 'Utilidades & Suportes', slug: 'utilidades', description: 'Suportes, organizadores, acessórios funcionais', icon: 'Wrench', orderIndex: 3 },
    { name: 'Personalizados', slug: 'personalizados', description: 'Mini-você, logos 3D, peças sob medida', icon: 'Sparkles', orderIndex: 4 },
  ]

  for (const cat of defaultCategories) {
    await db.insert(categories).values(cat).onConflictDoNothing()
  }

  // Settings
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
}