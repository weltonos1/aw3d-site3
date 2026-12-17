import db from './db'

// Types
export interface Category {
  id: number
  name: string
  slug: string
  description: string | null
  icon: string | null
  order_index: number
  created_at: string
}

export interface Product {
  id: number
  name: string
  slug: string
  description: string | null
  short_description: string | null
  price: number
  compare_at_price: number | null
  category_id: number | null
  images: string // JSON array
  featured: number
  active: number
  stock: number
  sku: string | null
  weight: number | null
  dimensions: string | null // JSON
  material: string | null
  color: string | null
  tags: string | null // JSON array
  seo_title: string | null
  seo_description: string | null
  created_at: string
  updated_at: string
  category?: Category
}

export interface Order {
  id: number
  order_number: string
  customer_name: string
  customer_phone: string
  customer_email: string | null
  customer_address: string | null
  items: string // JSON array
  subtotal: number
  shipping_cost: number
  total: number
  status: string
  payment_method: string | null
  payment_status: string
  notes: string | null
  created_at: string
  updated_at: string
}

export interface User {
  id: number
  email: string
  password_hash: string
  name: string | null
  role: string
  created_at: string
}

export interface Setting {
  key: string
  value: string
  description: string | null
}

// Category helpers
export const getCategories = (): Category[] => {
  return db.prepare('SELECT * FROM categories ORDER BY order_index').all() as Category[]
}

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return db.prepare('SELECT * FROM categories WHERE slug = ?').get(slug) as Category | undefined
}

export const getCategoryById = (id: number): Category | undefined => {
  return db.prepare('SELECT * FROM categories WHERE id = ?').get(id) as Category | undefined
}

export const createCategory = (data: Omit<Category, 'id' | 'created_at'>): { lastInsertRowid: number } => {
  const result = db.prepare(`
    INSERT INTO categories (name, slug, description, icon, order_index)
    VALUES (?, ?, ?, ?, ?)
  `).run(data.name, data.slug, data.description, data.icon, data.order_index)
  return { lastInsertRowid: Number(result.lastInsertRowid) }
}

export const updateCategory = (id: number, data: Partial<Omit<Category, 'id' | 'created_at'>>): { changes: number } => {
  const fields = Object.keys(data).map(k => `${k} = ?`).join(', ')
  const values = Object.values(data)
  return db.prepare(`UPDATE categories SET ${fields} WHERE id = ?`).run(...values, id)
}

export const deleteCategory = (id: number): { changes: number } => {
  return db.prepare('DELETE FROM categories WHERE id = ?').run(id)
}

// Product helpers
export const getProducts = (options?: { category?: string; featured?: boolean; active?: boolean; limit?: number; offset?: number }): Product[] => {
  let query = 'SELECT p.*, c.name as category_name, c.slug as category_slug FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE 1=1'
  const params: any[] = []

  if (options?.category) {
    query += ' AND c.slug = ?'
    params.push(options.category)
  }
  if (options?.featured) {
    query += ' AND p.featured = 1'
  }
  if (options?.active !== undefined) {
    query += ' AND p.active = ?'
    params.push(options.active ? 1 : 0)
  }

  query += ' ORDER BY p.created_at DESC'

  if (options?.limit) {
    query += ' LIMIT ?'
    params.push(options.limit)
  }
  if (options?.offset) {
    query += ' OFFSET ?'
    params.push(options.offset)
  }

  return db.prepare(query).all(...params) as Product[]
}

export const getProductBySlug = (slug: string): Product | undefined => {
  return db.prepare(`
    SELECT p.*, c.name as category_name, c.slug as category_slug
    FROM products p LEFT JOIN categories c ON p.category_id = c.id
    WHERE p.slug = ?
  `).get(slug) as Product | undefined
}

export const getProductById = (id: number): Product | undefined => {
  return db.prepare(`
    SELECT p.*, c.name as category_name, c.slug as category_slug
    FROM products p LEFT JOIN categories c ON p.category_id = c.id
    WHERE p.id = ?
  `).get(id) as Product | undefined
}

export const createProduct = (data: Omit<Product, 'id' | 'created_at' | 'updated_at' | 'category'>): { lastInsertRowid: number } => {
  const result = db.prepare(`
    INSERT INTO products (
      name, slug, description, short_description, price, compare_at_price,
      category_id, images, featured, active, stock, sku, weight, dimensions,
      material, color, tags, seo_title, seo_description
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    data.name, data.slug, data.description, data.short_description, data.price,
    data.compare_at_price, data.category_id, data.images, data.featured ? 1 : 0,
    data.active ? 1 : 0, data.stock, data.sku, data.weight, data.dimensions,
    data.material, data.color, data.tags, data.seo_title, data.seo_description
  )
  return { lastInsertRowid: Number(result.lastInsertRowid) }
}

export const updateProduct = (id: number, data: Partial<Omit<Product, 'id' | 'created_at' | 'updated_at' | 'category'>>): { changes: number } => {
  const fields = Object.keys(data).map(k => `${k} = ?`).join(', ')
  const values = Object.values(data)
  return db.prepare(`UPDATE products SET ${fields}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`).run(...values, id)
}

export const deleteProduct = (id: number): { changes: number } => {
  return db.prepare('DELETE FROM products WHERE id = ?').run(id)
}

export const getProductsCount = (): number => {
  return (db.prepare('SELECT COUNT(*) as count FROM products').get() as { count: number }).count
}

export const getFeaturedProducts = (limit = 8): Product[] => {
  return db.prepare(`
    SELECT p.*, c.name as category_name, c.slug as category_slug
    FROM products p LEFT JOIN categories c ON p.category_id = c.id
    WHERE p.featured = 1 AND p.active = 1
    ORDER BY p.created_at DESC LIMIT ?
  `).all(limit) as Product[]
}

// Order helpers
export const getOrders = (options?: { status?: string; limit?: number; offset?: number }): Order[] => {
  let query = 'SELECT * FROM orders WHERE 1=1'
  const params: any[] = []

  if (options?.status) {
    query += ' AND status = ?'
    params.push(options.status)
  }

  query += ' ORDER BY created_at DESC'

  if (options?.limit) {
    query += ' LIMIT ?'
    params.push(options.limit)
  }
  if (options?.offset) {
    query += ' OFFSET ?'
    params.push(options.offset)
  }

  return db.prepare(query).all(...params) as Order[]
}

export const getOrderById = (id: number): Order | undefined => {
  return db.prepare('SELECT * FROM orders WHERE id = ?').get(id) as Order | undefined
}

export const getOrderByNumber = (orderNumber: string): Order | undefined => {
  return db.prepare('SELECT * FROM orders WHERE order_number = ?').get(orderNumber) as Order | undefined
}

export const createOrder = (data: Omit<Order, 'id' | 'created_at' | 'updated_at'>): { lastInsertRowid: number } => {
  const result = db.prepare(`
    INSERT INTO orders (
      order_number, customer_name, customer_phone, customer_email, customer_address,
      items, subtotal, shipping_cost, total, status, payment_method, payment_status, notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    data.order_number, data.customer_name, data.customer_phone, data.customer_email,
    data.customer_address, data.items, data.subtotal, data.shipping_cost, data.total,
    data.status, data.payment_method, data.payment_status, data.notes
  )
  return { lastInsertRowid: Number(result.lastInsertRowid) }
}

export const updateOrder = (id: number, data: Partial<Omit<Order, 'id' | 'created_at' | 'updated_at'>>): { changes: number } => {
  const fields = Object.keys(data).map(k => `${k} = ?`).join(', ')
  const values = Object.values(data)
  return db.prepare(`UPDATE orders SET ${fields}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`).run(...values, id)
}

export const getOrdersCount = (): number => {
  return (db.prepare('SELECT COUNT(*) as count FROM orders').get() as { count: number }).count
}

export const getOrdersStats = () => {
  const total = getOrdersCount()
  const pending = (db.prepare("SELECT COUNT(*) as count FROM orders WHERE status = 'pending'").get() as { count: number }).count
  const confirmed = (db.prepare("SELECT COUNT(*) as count FROM orders WHERE status = 'confirmed'").get() as { count: number }).count
  const processing = (db.prepare("SELECT COUNT(*) as count FROM orders WHERE status = 'processing'").get() as { count: number }).count
  const shipped = (db.prepare("SELECT COUNT(*) as count FROM orders WHERE status = 'shipped'").get() as { count: number }).count
  const delivered = (db.prepare("SELECT COUNT(*) as count FROM orders WHERE status = 'delivered'").get() as { count: number }).count
  const revenue = (db.prepare("SELECT COALESCE(SUM(total), 0) as total FROM orders WHERE payment_status = 'paid'").get() as { total: number }).total

  return { total, pending, confirmed, processing, shipped, delivered, revenue }
}

// User helpers
export const getUserByEmail = (email: string): User | undefined => {
  return db.prepare('SELECT * FROM users WHERE email = ?').get(email) as User | undefined
}

export const getUserById = (id: number): User | undefined => {
  return db.prepare('SELECT * FROM users WHERE id = ?').get(id) as User | undefined
}

// Settings helpers
export const getSetting = (key: string): Setting | undefined => {
  return db.prepare('SELECT * FROM settings WHERE key = ?').get(key) as Setting | undefined
}

export const getSettings = (): Setting[] => {
  return db.prepare('SELECT * FROM settings').all() as Setting[]
}

export const setSetting = (key: string, value: string, description?: string): { changes: number } => {
  return db.prepare(`
    INSERT INTO settings (key, value, description) VALUES (?, ?, ?)
    ON CONFLICT(key) DO UPDATE SET value = ?, description = ?
  `).run(key, value, description || null, value, description || null)
}

// Utility: generate slug
export const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// Utility: generate order number
export const generateOrderNumber = (): string => {
  const date = new Date()
  const year = date.getFullYear().toString().slice(-2)
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  return `AW${year}${month}${day}${random}`
}