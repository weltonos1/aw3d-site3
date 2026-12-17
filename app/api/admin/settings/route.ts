export const runtime = 'nodejs'
import { auth } from '@/lib/auth'
import { getSettings, setSetting } from '@/lib/db/helpers'
import { NextResponse } from 'next/server'

export async function GET() {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  const settings = await getSettings()
  return NextResponse.json(settings)
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

  try {
    const data = await request.json()
    for (const setting of data) {
      await setSetting(setting.key, setting.value, setting.description)
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Erro ao salvar configurações:', error)
    return NextResponse.json({ error: 'Erro ao salvar configurações' }, { status: 500 })
  }
}
