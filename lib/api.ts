// API client for frontend
const API_BASE = ''

async function fetchAPI<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    next: { revalidate: 60 }, // Cache por 60 segundos
  })
  if (!res.ok) throw new Error(`API Error: ${res.status}`)
  return res.json()
}

export async function getProducts(params?: {
  category?: string
  featured?: boolean
  limit?: number
  offset?: number
}) {
  const searchParams = new URLSearchParams()
  if (params?.category) searchParams.set('category', params.category)
  if (params?.featured) searchParams.set('featured', 'true')
  if (params?.limit) searchParams.set('limit', params.limit.toString())
  if (params?.offset) searchParams.set('offset', params.offset.toString())
  
  return fetchAPI<any[]>(`/api/products?${searchParams}`)
}

export async function getProductBySlug(slug: string) {
  return fetchAPI<any>(`/api/products/${slug}`)
}

export async function getCategories() {
  return fetchAPI<any[]>(`/api/categories`)
}

export async function getFeaturedProducts(limit = 8) {
  return fetchAPI<any[]>(`/api/products?featured=true&limit=${limit}`)
}

export async function createOrder(data: {
  customer_name: string
  customer_phone: string
  customer_email?: string
  customer_address?: string
  items: any[]
  subtotal: number
  total: number
  payment_method?: string
  notes?: string
}) {
  const res = await fetch(`${API_BASE}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Erro ao criar pedido')
  return res.json()
}