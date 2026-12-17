import { AdminSessionProvider } from '@/components/AdminSessionProvider'
import { AdminLayoutClient } from './AdminLayoutClient'

export const dynamic = 'force-dynamic'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminSessionProvider>
      <AdminLayoutClient>{children}</AdminLayoutClient>
    </AdminSessionProvider>
  )
}