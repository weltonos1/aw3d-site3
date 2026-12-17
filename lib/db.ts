import Database from 'better-sqlite3'
import path from 'path'
import fs from 'fs'
import bcrypt from 'bcryptjs'

// Use process.cwd() for reliable path resolution in Node.js
const dbPath = path.join(process.cwd(), 'data', 'aw3d.db')

// Criar diretório se não existir
const dataDir = path.dirname(dbPath)
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
}

const db = new Database(dbPath)

// Habilitar WAL mode para melhor performance
db.pragma('journal_mode = WAL')

// Criar tabelas
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    name TEXT,
    role TEXT DEFAULT 'admin',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    icon TEXT,
    order_index INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    short_description TEXT,
    price REAL NOT NULL,
    compare_at_price REAL,
    category_id INTEGER,
    images TEXT,
    featured BOOLEAN DEFAULT 0,
    active BOOLEAN DEFAULT 1,
    stock INTEGER DEFAULT 0,
    sku TEXT,
    weight REAL,
    dimensions TEXT,
    material TEXT,
    color TEXT,
    tags TEXT,
    seo_title TEXT,
    seo_description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_number TEXT UNIQUE NOT NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_email TEXT,
    customer_address TEXT,
    items TEXT NOT NULL,
    subtotal REAL NOT NULL,
    shipping_cost REAL DEFAULT 0,
    total REAL NOT NULL,
    status TEXT DEFAULT 'pending',
    payment_method TEXT,
    payment_status TEXT DEFAULT 'pending',
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT,
    description TEXT
  );
`)

// Inserir categorias padrão se não existirem
const defaultCategories = [
  { name: 'Geek & Colecionáveis', slug: 'geek', description: 'Action figures, capacetes, colecionáveis', icon: 'Gamepad2', order_index: 1 },
  { name: 'Decoração', slug: 'decoracao', description: 'Vasos, luminárias, quadros 3D, decoração', icon: 'Home', order_index: 2 },
  { name: 'Utilidades & Suportes', slug: 'utilidades', description: 'Suportes, organizadores, acessórios funcionais', icon: 'Wrench', order_index: 3 },
  { name: 'Personalizados', slug: 'personalizados', description: 'Mini-você, logos 3D, peças sob medida', icon: 'Sparkles', order_index: 4 },
]

const insertCategory = db.prepare(`
  INSERT OR IGNORE INTO categories (name, slug, description, icon, order_index)
  VALUES (?, ?, ?, ?, ?)
`)

for (const cat of defaultCategories) {
  insertCategory.run(cat.name, cat.slug, cat.description, cat.icon, cat.order_index)
}

// Inserir admin padrão se não existir
const hash = bcrypt.hashSync('aw3d123', 10)

const insertAdmin = db.prepare(`
  INSERT OR IGNORE INTO users (email, password_hash, name, role)
  VALUES (?, ?, ?, ?)
`)
insertAdmin.run('admin@aw3d.com', hash, 'Administrador AW3D', 'admin')

// Inserir configurações padrão
const defaultSettings = [
  { key: 'site_name', value: 'AW3D — Arte de criar em 3D', description: 'Nome do site' },
  { key: 'whatsapp', value: '5511954685492', description: 'WhatsApp para pedidos' },
  { key: 'instagram_url', value: 'https://instagram.com/Aw3d_criarem3d', description: 'URL do Instagram' },
  { key: 'shopee_url', value: 'https://br.shp.ee/jQMxgobt', description: 'URL da Shopee' },
  { key: 'currency', value: 'BRL', description: 'Moeda' },
  { key: 'shipping_free_threshold', value: '299.90', description: 'Frete grátis acima de' },
]

const insertSetting = db.prepare(`
  INSERT OR IGNORE INTO settings (key, value, description)
  VALUES (?, ?, ?)
`)

for (const setting of defaultSettings) {
  insertSetting.run(setting.key, setting.value, setting.description)
}

// Inserir produtos padrão se não existirem
const { produtos } = require('../data/produtos.ts')

const categoryMap: Record<string, number> = {
  geek: 1,
  decoracao: 2,
  utilidades: 3,
  personalizados: 4,
}

const insertProduct = db.prepare(`
  INSERT OR IGNORE INTO products (
    name, slug, description, short_description, price, compare_at_price,
    category_id, images, featured, active, stock, sku, weight, dimensions,
    material, color, tags, seo_title, seo_description
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`)

for (const prod of produtos) {
  const categoryId = categoryMap[prod.categoria] || 1
  const slug = prod.id
  const images = JSON.stringify([prod.imagem])
  const tags = JSON.stringify([prod.categoria])
  
  insertProduct.run(
    prod.nome,
    slug,
    prod.descricao,
    prod.descricao,
    prod.preco,
    null,
    categoryId,
    images,
    prod.destaque ? 1 : 0,
    1,
    100,
    `AW3D-${slug.toUpperCase()}`,
    null,
    null,
    'PLA/PETG Premium',
    null,
    tags,
    prod.nome,
    prod.descricao
  )
}

export default db