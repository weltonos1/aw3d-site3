const { neon } = require('@neondatabase/serverless');

console.log('Iniciando verificação...');
console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'SET' : 'NOT SET');

const sql = neon(process.env.DATABASE_URL);

async function verify() {
  try {
    console.log('Conectando...');
    const products = await sql`SELECT COUNT(*) as count FROM products`;
    console.log('Produtos:', products);
    
    const users = await sql`SELECT * FROM users`;
    console.log('Users:', users);
    
    const categories = await sql`SELECT * FROM categories`;
    console.log('Categorias:', categories);
    
    const settings = await sql`SELECT * FROM settings`;
    console.log('Settings:', settings);
  } catch (e) {
    console.error('Erro:', e);
  }
}

verify();