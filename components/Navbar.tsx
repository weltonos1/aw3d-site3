'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ShoppingBag, MessageCircle } from 'lucide-react'
import { Logo } from './Logo'
import { CONFIG } from '@/data/produtos'

const navLinks = [
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#como-funciona', label: 'Como Funciona' },
  { href: '#personalizados', label: 'Personalizados' },
  { href: '#contato', label: 'Contato' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-border/50 shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
          : 'bg-transparent'
      }`}
      role="banner"
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Navegação principal">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Logo size="lg" />
          </div>

          {/* Links Desktop */}
          <div className="hidden md:flex md:items-center md:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(link.href)
                }}
                className="relative text-slate-300 hover:text-cyan-400 font-medium transition-colors duration-200 after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:w-0 after:bg-gradient-to-r after:from-cyan-400 after:to-emerald-400 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Ações Desktop */}
          <div className="hidden md:flex md:items-center md:gap-3">
            <Link
              href={CONFIG.shopeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors flex items-center gap-2"
              aria-label="Loja na Shopee"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              Shopee
            </Link>
            <a
              href={`https://wa.me/${CONFIG.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-6 py-2.5 text-sm font-semibold text-background bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full overflow-hidden transition-all duration-300 hover:shadow-glow-emerald hover:scale-105"
              aria-label="Pedir orçamento no WhatsApp"
            >
              <span className="relative flex items-center gap-2 z-10">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Pedir no WhatsApp
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
            </a>
          </div>

          {/* Botão Mobile Menu */}
          <button
            className="md:hidden p-2 text-slate-300 hover:text-cyan-400 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'
          }`}
          role="navigation"
          aria-label="Menu mobile"
        >
          <div className="pt-4 space-y-3 border-t border-border/30">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(link.href)
                }}
                className="block px-2 py-3 text-slate-300 hover:text-cyan-400 font-medium transition-colors rounded-lg hover:bg-surface/50"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 space-y-3 border-t border-border/30 flex flex-col gap-3">
              <a
                href={CONFIG.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3 text-slate-300 hover:text-emerald-400 font-medium transition-colors rounded-lg border border-border/50 hover:border-emerald-500/50"
              >
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                Loja na Shopee
              </a>
              <a
                href={`https://wa.me/${CONFIG.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3 font-semibold text-background bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg transition-all hover:shadow-glow-emerald"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                Pedir no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}