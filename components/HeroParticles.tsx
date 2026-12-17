'use client'

import { useEffect, useState } from 'react'

interface Particle {
  width: number
  height: number
  top: number
  left: number
  animationDelay: number
  animationDuration: number
}

function generateParticles(): Particle[] {
  return [...Array(20)].map(() => ({
    width: Math.random() * 100 + 50,
    height: Math.random() * 100 + 50,
    top: Math.random() * 100,
    left: Math.random() * 100,
    animationDelay: Math.random() * 10,
    animationDuration: 15 + Math.random() * 10,
  }))
}

export function HeroParticles() {
  const [particles, setParticles] = useState<Particle[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setParticles(generateParticles())
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-gradient-to-r from-cyan-400/20 to-emerald-400/20 blur-xl"
          style={{
            width: `${p.width}px`,
            height: `${p.height}px`,
            top: `${p.top}%`,
            left: `${p.left}%`,
            animationDelay: `${p.animationDelay}s`,
            animationDuration: `${p.animationDuration}s`,
          }}
        />
      ))}
    </div>
  )
}