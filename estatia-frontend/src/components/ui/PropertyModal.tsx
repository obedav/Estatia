'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  BadgeCheck,
  MessageCircle,
  Phone,
  Bed,
  Bath,
  Car,
  Maximize,
  Heart,
  Share2,
  Shield,
  Expand,
  ExternalLink,
} from 'lucide-react'
import {
  formatNaira,
  generateWhatsAppLink,
  generateCallLink,
  type NigerianProperty,
} from '@/lib/data/nigeria'

interface PropertyModalProps {
  property: NigerianProperty | null
  onClose: () => void
}

export default function PropertyModal({ property, onClose }: PropertyModalProps) {
  const [imageIndex, setImageIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [saved, setSaved] = useState(false)
  const [copied, setCopied] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const thumbnailRef = useRef<HTMLDivElement>(null)

  // Animate in
  useEffect(() => {
    if (property) {
      requestAnimationFrame(() => setIsVisible(true))
    } else {
      setIsVisible(false)
    }
  }, [property])

  // Reset state when property changes
  useEffect(() => {
    setImageIndex(0)
    setSaved(false)
    setCopied(false)
    setFullscreen(false)
  }, [property])

  // Body scroll lock
  useEffect(() => {
    if (property) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [property])

  // Scroll thumbnail into view
  useEffect(() => {
    if (thumbnailRef.current) {
      const active = thumbnailRef.current.children[imageIndex] as HTMLElement
      if (active) {
        active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
      }
    }
  }, [imageIndex])

  const prevImage = useCallback(() => {
    if (!property) return
    setImageIndex((i) => (i === 0 ? property.images.length - 1 : i - 1))
  }, [property])

  const nextImage = useCallback(() => {
    if (!property) return
    setImageIndex((i) => (i === property.images.length - 1 ? 0 : i + 1))
  }, [property])

  const handleClose = useCallback(() => {
    setIsClosing(true)
    setIsVisible(false)
    setTimeout(() => {
      setIsClosing(false)
      onClose()
    }, 300)
  }, [onClose])

  // Keyboard navigation
  useEffect(() => {
    if (!property) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (fullscreen) {
          setFullscreen(false)
        } else {
          handleClose()
        }
      }
      if (e.key === 'ArrowLeft') prevImage()
      if (e.key === 'ArrowRight') nextImage()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [property, handleClose, prevImage, nextImage, fullscreen])

  // Touch swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return
    const diff = touchStart - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextImage()
      else prevImage()
    }
    setTouchStart(null)
  }

  const handleShare = async () => {
    const url = `${window.location.origin}/properties/${property?.id}`
    if (navigator.share) {
      try {
        await navigator.share({ title: property?.title, url })
      } catch { /* user cancelled */ }
    } else {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (!property && !isClosing) return null
  if (!property) return null

  const images = property.images
  const priceSuffix =
    property.listingType === 'rent'
      ? '/year'
      : property.listingType === 'shortlet'
      ? '/night'
      : ''

  const listingLabel =
    property.listingType === 'rent'
      ? 'For Rent'
      : property.listingType === 'sale'
      ? 'For Sale'
      : 'Short Let'

  const listingBadgeColor =
    property.listingType === 'rent'
      ? 'from-blue-500 to-blue-600'
      : property.listingType === 'sale'
      ? 'from-emerald-500 to-emerald-600'
      : 'from-purple-500 to-purple-600'

  const specs = [
    property.bedrooms > 0 && { value: property.bedrooms, label: 'Beds', icon: Bed },
    property.bathrooms > 0 && { value: property.bathrooms, label: 'Baths', icon: Bath },
    property.toilets > 0 && { value: property.toilets, label: 'Toilets', icon: Bath },
    property.parkingSpaces > 0 && { value: property.parkingSpaces, label: 'Parking', icon: Car },
    property.squareMeters && { value: property.squareMeters, label: 'sqm', icon: Maximize },
  ].filter(Boolean) as { value: number; label: string; icon: typeof Bed }[]

  // --- Fullscreen gallery overlay ---
  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-[60] bg-black flex flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between p-4 text-white">
          <span className="text-sm font-medium opacity-80">
            {imageIndex + 1} / {images.length}
          </span>
          <button
            onClick={() => setFullscreen(false)}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main image */}
        <div
          className="flex-1 relative"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <Image
            src={images[imageIndex]}
            alt={`${property.title} - ${imageIndex + 1}`}
            fill
            className="object-contain"
          />
          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-7 h-7" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-7 h-7" />
              </button>
            </>
          )}
        </div>

        {/* Thumbnail strip */}
        <div className="p-4">
          <div className="flex gap-2 overflow-x-auto justify-center scrollbar-hide">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setImageIndex(i)}
                className={`relative w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all duration-200 ${
                  i === imageIndex ? 'border-white scale-110' : 'border-transparent opacity-50 hover:opacity-80'
                }`}
              >
                <Image src={img} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // --- Main modal ---
  return (
    <div
      className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center transition-all duration-300 ${
        isVisible ? 'bg-black/60 backdrop-blur-md' : 'bg-black/0 backdrop-blur-none'
      }`}
      onClick={handleClose}
    >
      <div
        className={`relative w-full sm:max-w-5xl sm:mx-4 max-h-[95vh] sm:max-h-[90vh] bg-white sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col transition-all duration-300 ease-out ${
          isVisible
            ? 'translate-y-0 sm:scale-100 opacity-100'
            : 'translate-y-full sm:translate-y-0 sm:scale-95 opacity-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* === Desktop: Split layout | Mobile: Stacked === */}
        <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">

          {/* ---- Left: Image Gallery ---- */}
          <div className="lg:w-[55%] flex-shrink-0 flex flex-col bg-gray-900 relative">
            {/* Main Image */}
            <div
              className="relative aspect-[4/3] lg:aspect-auto lg:flex-1"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {images.map((img, i) => (
                <Image
                  key={img}
                  src={img}
                  alt={`${property.title} - ${i + 1}`}
                  fill
                  className={`object-cover transition-opacity duration-500 ${
                    i === imageIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                  priority={i === 0}
                />
              ))}

              {/* Gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

              {/* Top bar */}
              <div className="absolute top-0 left-0 right-0 p-4 flex items-start justify-between">
                <span className={`px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r ${listingBadgeColor} shadow-lg`}>
                  {listingLabel}
                </span>

                <div className="flex items-center gap-2">
                  {/* Image counter */}
                  {images.length > 1 && (
                    <span className="px-3 py-1.5 rounded-xl bg-black/40 backdrop-blur-md text-white text-xs font-semibold tabular-nums">
                      {imageIndex + 1} / {images.length}
                    </span>
                  )}

                  {/* Fullscreen */}
                  <button
                    onClick={() => setFullscreen(true)}
                    className="w-9 h-9 rounded-xl bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/60 transition-colors"
                  >
                    <Expand className="w-4 h-4" />
                  </button>

                  {/* Close - mobile only */}
                  <button
                    onClick={handleClose}
                    className="lg:hidden w-9 h-9 rounded-xl bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/60 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Arrow navigation */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-2xl bg-white/90 text-gray-800 flex items-center justify-center shadow-lg hover:bg-white transition-all hover:scale-105 active:scale-95"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-2xl bg-white/90 text-gray-800 flex items-center justify-center shadow-lg hover:bg-white transition-all hover:scale-105 active:scale-95"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Bottom: price overlay on mobile */}
              <div className="absolute bottom-0 left-0 right-0 p-4 lg:hidden">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-1">Price</p>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-bold text-white">{formatNaira(property.price)}</span>
                      {priceSuffix && <span className="text-white/60 text-sm">{priceSuffix}</span>}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSaved(!saved)}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                        saved
                          ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                          : 'bg-white/90 text-gray-700 hover:bg-white'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={handleShare}
                      className="w-10 h-10 rounded-xl bg-white/90 text-gray-700 hover:bg-white flex items-center justify-center transition-all"
                    >
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Thumbnail filmstrip */}
            {images.length > 1 && (
              <div
                ref={thumbnailRef}
                className="hidden sm:flex gap-1.5 p-3 bg-gray-900/95 overflow-x-auto scrollbar-hide"
              >
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setImageIndex(i)}
                    className={`relative w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 transition-all duration-200 ring-2 ${
                      i === imageIndex
                        ? 'ring-white opacity-100 scale-105'
                        : 'ring-transparent opacity-50 hover:opacity-80'
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Dot indicators — mobile only */}
            {images.length > 1 && (
              <div className="sm:hidden absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setImageIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === imageIndex ? 'bg-white w-6' : 'bg-white/40 w-1.5'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* ---- Right: Property Details ---- */}
          <div className="lg:w-[45%] flex flex-col overflow-hidden">
            {/* Close button — desktop */}
            <div className="hidden lg:flex justify-end p-4 pb-0">
              <button
                onClick={handleClose}
                className="w-10 h-10 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-700 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-5 lg:px-6 pt-5 lg:pt-2 pb-4 space-y-5">

              {/* Price — desktop */}
              <div className="hidden lg:block">
                <div className="bg-gradient-to-r from-[#141e35] to-[#1e2a4a] rounded-2xl p-5 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                    backgroundSize: '24px 24px'
                  }} />
                  <div className="relative">
                    <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-1">Price</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-white">{formatNaira(property.price)}</span>
                      {priceSuffix && <span className="text-white/50 text-sm font-medium">{priceSuffix}</span>}
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => setSaved(!saved)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all ${
                        saved
                          ? 'bg-red-500 text-white'
                          : 'bg-white/10 text-white/80 hover:bg-white/20'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                      {saved ? 'Saved' : 'Save'}
                    </button>
                    <button
                      onClick={handleShare}
                      className="px-4 py-2 rounded-xl bg-white/10 text-white/80 hover:bg-white/20 text-sm font-medium flex items-center gap-2 transition-all"
                    >
                      <Share2 className="w-4 h-4" />
                      {copied ? 'Copied!' : 'Share'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Title & location */}
              <div>
                <h2 className="text-xl lg:text-2xl font-bold text-gray-900 leading-tight">
                  {property.title}
                </h2>
                <div className="flex items-center gap-2 mt-2 text-gray-500">
                  <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-[#1e2a4a]" />
                  </div>
                  <span className="text-sm font-medium">{property.address}, {property.area}, {property.state}</span>
                </div>
              </div>

              {/* Specs grid */}
              {specs.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-3 gap-2">
                  {specs.map((spec, i) => (
                    <div
                      key={i}
                      className="bg-gray-50 rounded-2xl p-3 text-center group hover:bg-[#faf6ef] transition-colors"
                    >
                      <spec.icon className="w-5 h-5 text-[#1e2a4a] mx-auto mb-1.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                      <p className="text-lg font-bold text-gray-900">{spec.value}</p>
                      <p className="text-xs text-gray-500 font-medium">{spec.label}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Description */}
              {property.description && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">About this property</h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-4">
                    {property.description}
                  </p>
                </div>
              )}

              {/* Features */}
              {property.features.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Features</h3>
                  <div className="flex flex-wrap gap-2">
                    {property.features.slice(0, 8).map((feature) => (
                      <span
                        key={feature}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#faf6ef] border border-[#f0d9a0]/30 text-[#1e2a4a] rounded-xl text-xs font-medium"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#c4a265]" />
                        {feature.replace(/-/g, ' ')}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Verified badge */}
              {property.isVerifiedAgent && (
                <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-100 rounded-2xl p-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-emerald-900">Verified Property</p>
                    <p className="text-xs text-emerald-600">This listing has been verified by our team</p>
                  </div>
                </div>
              )}

              {/* Agent card */}
              <div className="bg-gray-50 rounded-2xl p-4">
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-3">Listed by</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1e2a4a] to-[#141e35] flex items-center justify-center text-white text-lg font-bold shadow-lg shadow-[#1e2a4a]/20">
                    {property.agentName.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 truncate">{property.agentName}</p>
                    {property.companyName && (
                      <p className="text-xs text-gray-500 truncate">{property.companyName}</p>
                    )}
                    {property.isVerifiedAgent && (
                      <p className="text-xs text-[#1e2a4a] flex items-center gap-1 font-semibold mt-0.5">
                        <BadgeCheck className="w-3.5 h-3.5" /> Verified Agent
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Spacer for fixed bottom bar */}
              <div className="h-2" />
            </div>

            {/* Fixed action bar */}
            <div className="border-t border-gray-100 bg-white p-4 flex gap-2 flex-shrink-0">
              <a
                href={generateCallLink(property.agentPhone)}
                className="w-12 h-12 rounded-2xl border-2 border-gray-200 hover:border-[#1e2a4a] text-gray-600 hover:text-[#1e2a4a] flex items-center justify-center transition-colors flex-shrink-0"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a
                href={generateWhatsAppLink(property.agentPhone, property.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5a] text-white py-3 rounded-2xl font-semibold transition-colors text-sm shadow-lg shadow-[#25D366]/20"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
              <Link
                href={`/properties/${property.id}`}
                className="flex-1 flex items-center justify-center gap-2 bg-[#1e2a4a] hover:bg-[#141e35] text-white py-3 rounded-2xl font-semibold transition-colors text-sm shadow-lg shadow-[#1e2a4a]/20"
              >
                Full Details
                <ExternalLink className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
