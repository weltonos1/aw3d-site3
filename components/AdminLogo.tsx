'use client'

import { LayoutDashboard, Package, ShoppingBag, Settings, LogOut, Users, BarChart3, Menu, X, ChevronRight } from 'lucide-react'

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Produtos', icon: Package },
  { href: '/admin/orders', label: 'Pedidos', icon: ShoppingBag },
  { href: '/admin/categories', label: 'Categorias', icon: ChevronRight },
  { href: '/admin/settings', label: 'Configurações', icon: Settings },
]

function AdminLogoMark() {
  return (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="adminLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00D4FF" />
          <stop offset="50%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#00D4FF" />
        </linearGradient>
      </defs>
      <path d="M24 8 C16 8 12 14 12 22 C12 26 14 29 18 31 C20 32 22 31 24 28 C26 31 28 32 30 31 C34 29 36 26 36 22 C36 14 32 8 24 8 Z" stroke="url(#adminLogoGrad)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 40 C32 40 36 34 36 26 C36 22 34 19 30 17 C28 16 26 17 24 20 C22 17 20 16 18 17 C14 19 12 22 12 26 C12 34 16 40 24 40 Z" stroke="url(#adminLogoGrad)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="8" r="2" fill="#00D4FF" />
      <circle cx="24" cy="40" r="2" fill="#10B981" />
    </svg>
  )
}

function MobileLogoMark() {
  return (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mobileLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00D4FF" />
          <stop offset="50%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#00D4FF" />
        </linearGradient>
      </defs>
      <path d="M24 8 C16 8 12 14 12 22 C12 26 14 29 18 31 C20 32 22 31 24 28 C26 31 28 32 30 31 C34 29 36 26 36 22 C36 14 32 8 24 8 Z" stroke="url(#mobileLogoGrad)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 40 C32 40 36 34 36 26 C36 22 34 19 30 17 C28 16 26 17 24 20 C22 17 20 16 18 17 C14 19 12 22 12 26 C12 34 16 40 24 40 Z" stroke="url(#mobileLogoGrad)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export { navItems, AdminLogoMark, MobileLogoMark }