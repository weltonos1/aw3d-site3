'use client'

import { Infinity } from 'lucide-react'
import { CONFIG } from '@/data/produtos'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Logo({ size = 'md', className = '' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-6 h-6 text-2xl',
    md: 'w-8 h-8 text-3xl',
    lg: 'w-10 h-10 text-4xl',
  }

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  }

  return (
    <a href="/" className={`flex items-center gap-2 ${className}`} aria-label={`${CONFIG.empresa} - Início`}>
      <div className="relative flex items-center justify-center">
        <svg
          viewBox="0 0 48 48"
          className={sizeClasses[size]}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Fundo com gradiente */}
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00D4FF" />
              <stop offset="50%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#00D4FF" />
            </linearGradient>
            <linearGradient id="logoGradientText" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00D4FF" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>
          
          {/* Símbolo infinito wireframe 3D */}
          <g filter="drop-shadow(0 0 8px rgba(0, 212, 255, 0.6))">
            {/* Loop superior do infinito */}
            <path
              d="M24 8 C16 8 12 14 12 22 C12 26 14 29 18 31 C20 32 22 31 24 28 C26 31 28 32 30 31 C34 29 36 26 36 22 C36 14 32 8 24 8 Z"
              stroke="url(#logoGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              className="animate-pulse-glow"
            />
            {/* Loop inferior do infinito */}
            <path
              d="M24 40 C32 40 36 34 36 26 C36 22 34 19 30 17 C28 16 26 17 24 20 C22 17 20 16 18 17 C14 19 12 22 12 26 C12 34 16 40 24 40 Z"
              stroke="url(#logoGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              className="animate-pulse-glow"
              style={{ animationDelay: '0.5s' }}
            />
            {/* Linhas de conexão wireframe */}
            <line x1="24" y1="8" x2="24" y2="40" stroke="#00D4FF" strokeWidth="1" strokeDasharray="4,4" opacity="0.5" />
            <line x1="12" y1="24" x2="36" y2="24" stroke="#10B981" strokeWidth="1" strokeDasharray="4,4" opacity="0.5" />
            {/* Pontos de vértice */}
            <circle cx="24" cy="8" r="2" fill="#00D4FF" className="animate-float" />
            <circle cx="24" cy="40" r="2" fill="#10B981" className="animate-float" style={{ animationDelay: '1s' }} />
            <circle cx="12" cy="22" r="1.5" fill="#00D4FF" opacity="0.7" />
            <circle cx="36" cy="22" r="1.5" fill="#10B981" opacity="0.7" />
            <circle cx="18" cy="31" r="1.5" fill="#00D4FF" opacity="0.7" />
            <circle cx="30" cy="31" r="1.5" fill="#10B981" opacity="0.7" />
            <circle cx="18" cy="17" r="1.5" fill="#00D4FF" opacity="0.7" />
            <circle cx="30" cy="17" r="1.5" fill="#10B981" opacity="0.7" />
          </g>
        </svg>
        
        {/* Brilho animado por trás */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-400 rounded-full opacity-20 blur-xl animate-pulse" style={{ animationDuration: '4s' }} />
      </div>
      
      <span className={`font-jakarta font-bold bg-gradient-to-r from-cyan-400 via-white to-emerald-400 bg-clip-text text-transparent ${textSizeClasses[size]}`}>
        AW3D
      </span>
      <span className={`font-inter font-medium text-slate-400 hidden sm:inline ${textSizeClasses[size]}`}>
        — Arte de criar em 3D
      </span>
    </a>
  )
}