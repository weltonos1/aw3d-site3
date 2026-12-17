export const runtime = 'nodejs'
import { getCategories } from '@/lib/db-helpers'
import { NextResponse } from 'next/server'

export async function GET() {
  const categories = getCategories()
  return NextResponse.json(categories)
}
