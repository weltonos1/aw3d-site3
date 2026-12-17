import { neon } from '@neondatabase/serverless'

const sql = neon(process.env.DATABASE_URL!)

async function migrate() {
  console.log('🔧 Criando tabelas...')
  
  // Users
  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      name VARCHAR(255),
      role VARCHAR(50) DEFAULT 'admin' NOT NULL,
      created_at TIMESTAMP DEFAULT NOW() NOT NULL
    )
  `
  console.log('✅ users')
  
  // Categories
  await sql`
    CREATE TABLE IF NOT EXISTS categories (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) UNIQUE NOT NULL,
      slug VARCHAR(100) UNIQUE NOT NULL,
      description TEXT,
      icon VARCHAR(50),
      order_index INTEGER DEFAULT 0 NOT NULL,
      created_at TIMESTAMP DEFAULT NOW() NOT NULL
    )
  `
  console.log('✅ categories')
  
  // Products
  await sql`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      slug VARCHAR(255) UNIQUE NOT NULL,
      description TEXT,
      short_description TEXT,
      price DECIMAL(10,2) NOT NULL,
      compare_at_price DECIMAL(10,2),
      category_id INTEGER REFERENCES categories(id),
      images JSONB DEFAULT '[]' NOT NULL,
      featured BOOLEAN DEFAULT FALSE NOT NULL,
      active BOOLEAN DEFAULT TRUE NOT NULL,
      stock INTEGER DEFAULT 0 NOT NULL,
      sku VARCHAR(100),
      weight DECIMAL(8,2),
      dimensions JSONB,
      material VARCHAR(100),
      color VARCHAR(100),
      tags JSONB DEFAULT '[]' NOT NULL,
      seo_title VARCHAR(255),
      seo_description TEXT,
      created_at TIMESTAMP DEFAULT NOW() NOT NULL,
      updated_at TIMESTAMP DEFAULT NOW() NOT NULL
    )
  `
  console.log('✅ products')
  
  // Orders
  await sql`
    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      order_number VARCHAR(50) UNIQUE NOT NULL,
      customer_name VARCHAR(255) NOT NULL,
      customer_phone VARCHAR(50) NOT NULL,
      customer_email VARCHAR(255),
      customer_address TEXT,
      items JSONB NOT NULL,
      subtotal DECIMAL(10,2) NOT NULL,
      shipping_cost DECIMAL(10,2) DEFAULT 0 NOT NULL,
      total DECIMAL(10,2) NOT NULL,
      status VARCHAR(50) DEFAULT 'pending' NOT NULL,
      payment_method VARCHAR(50),
      payment_status VARCHAR(50) DEFAULT 'pending' NOT NULL,
      notes TEXT,
      created_at TIMESTAMP DEFAULT NOW() NOT NULL,
      updated_at TIMESTAMP DEFAULT NOW() NOT NULL
    )
  `
  console.log('✅ orders')
  
  // Settings
  await sql`
    CREATE TABLE IF NOT EXISTS settings (
      key VARCHAR(100) PRIMARY KEY,
      value TEXT,
      description TEXT
    )
  `
  console.log('✅ settings')
  
  console.log('\n🎉 Todas as tabelas criadas!')
}

migrate().catch(console.error)