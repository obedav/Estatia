'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Shield, BadgeCheck, Lock } from 'lucide-react'
import { HeroSearchBar } from './HeroSearchBar'

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80',
]

export function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Rotate hero images every 6 seconds (unless reduced motion)
  useEffect(() => {
    if (reducedMotion) return
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % HERO_IMAGES.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [reducedMotion])

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative min-h-[85vh] flex items-center justify-center pt-16 overflow-hidden"
    >
      {/* Background Images */}
      {HERO_IMAGES.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity ${
            reducedMotion ? '' : 'duration-1000'
          } ${i === currentImage ? 'opacity-100' : 'opacity-0'}`}
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            priority={i === 0}
            quality={80}
          />
        </div>
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Subtle gradient at bottom for smooth transition to page content */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#faf6ef] to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16 sm:py-24">
        {/* Tagline */}
        <h1
          id="hero-heading"
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight tracking-tight animate-fade-in"
        >
          Find Your Home in{' '}
          <span className="bg-gradient-to-r from-[#f0d9a0] to-[#c4a265] bg-clip-text text-transparent">
            Nigeria
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-white/70 mb-10 max-w-xl mx-auto animate-fade-in-delay">
          <span className="text-white font-semibold">15,000+</span> verified properties across{' '}
          <span className="text-white font-semibold">36 states</span>
        </p>

        {/* Search Bar */}
        <div className="animate-fade-in-delay-2">
          <HeroSearchBar />
        </div>

        {/* Trust Signals */}
        <div className="mt-10 flex items-center justify-center gap-6 sm:gap-8 text-white/50 text-sm animate-fade-in-delay-2">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#c4a265]" />
            <span>Verified Properties</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-white/20" />
          <div className="flex items-center gap-2">
            <BadgeCheck className="w-4 h-4 text-[#c4a265]" />
            <span>Trusted Agents</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-white/20" />
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#c4a265]" />
            <span>Secure Platform</span>
          </div>
        </div>
      </div>
    </section>
  )
}
