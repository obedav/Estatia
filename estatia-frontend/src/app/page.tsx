'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  MapPin,
  Building2,
  Shield,
  Users,
  ArrowRight,
  BadgeCheck,
  MessageCircle,
  Sparkles,
  TrendingUp,
  Star,
  Zap,
  Lock,
  Globe,
  CheckCircle2,
  Heart,
  ArrowUpRight,
  Bot,
} from 'lucide-react'
import {
  SAMPLE_PROPERTIES,
  formatNaira,
  generateWhatsAppLink,
  type NigerianProperty
} from '@/lib/data/nigeria'
import PropertyModal from '@/components/ui/PropertyModal'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { HeroSection } from '@/components/home/HeroSection'

// Animated Number Counter
function AnimatedCounter({ value, suffix = '', prefix = '' }: { value: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const steps = 60
    const stepValue = value / steps
    let current = 0

    const timer = setInterval(() => {
      current += stepValue
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isVisible, value])

  return (
    <div ref={ref} className="text-4xl md:text-5xl lg:text-6xl font-bold">
      <span className="bg-gradient-to-r from-gray-900 via-blue-800 to-blue-600 bg-clip-text text-transparent">
        {prefix}{count.toLocaleString()}{suffix}
      </span>
    </div>
  )
}

// Property Card
function PropertyCard({ property, index, onSelect }: { property: typeof SAMPLE_PROPERTIES[0]; index: number; onSelect: (property: typeof SAMPLE_PROPERTIES[0]) => void }) {
  const [isHovered, setIsHovered] = useState(false)
  const [saved, setSaved] = useState(false)

  return (
    <div
      onClick={() => onSelect(property)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group cursor-pointer"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 border border-gray-100/80 hover:border-blue-200/50">
        {/* Image Container */}
        <div className="relative h-64 overflow-hidden">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            className={`object-cover transition-all duration-700 ${isHovered ? 'scale-110 brightness-105' : 'scale-100'}`}
          />

          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className={`absolute inset-0 bg-blue-600/20 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />

          {/* Floating Badge - Top Left */}
          <div className="absolute top-4 left-4 flex gap-2">
            <span className={`px-4 py-2 rounded-2xl text-xs font-bold backdrop-blur-xl shadow-lg ${
              property.listingType === 'rent'
                ? 'bg-blue-500/90 text-white shadow-blue-500/25'
                : property.listingType === 'sale'
                ? 'bg-emerald-500/90 text-white shadow-emerald-500/25'
                : 'bg-purple-500/90 text-white shadow-purple-500/25'
            }`}>
              {property.listingType === 'rent' ? 'For Rent' : property.listingType === 'sale' ? 'For Sale' : 'Short Let'}
            </span>
            {property.isFeatured && (
              <span className="px-3 py-2 rounded-2xl text-xs font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/25 flex items-center gap-1">
                <Star className="w-3 h-3 fill-current" /> Featured
              </span>
            )}
          </div>

          {/* Save Button - Top Right */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              setSaved(!saved)
            }}
            className={`absolute top-4 right-4 w-10 h-10 rounded-2xl backdrop-blur-xl flex items-center justify-center transition-all duration-300 ${
              saved
                ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                : 'bg-white/90 text-gray-600 hover:bg-white hover:text-red-500 shadow-lg'
            }`}
          >
            <Heart className={`w-5 h-5 transition-transform duration-300 ${saved ? 'fill-current scale-110' : ''} ${isHovered && !saved ? 'scale-110' : ''}`} />
          </button>

          {/* Verified Badge */}
          {property.isVerifiedAgent && (
            <div className="absolute bottom-20 left-4 bg-white/95 backdrop-blur-xl rounded-2xl px-3 py-2 flex items-center gap-2 shadow-lg">
              <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                <BadgeCheck className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold text-gray-900">Verified Agent</span>
            </div>
          )}

          {/* Price Tag */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-4 shadow-xl">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-gray-900">{formatNaira(property.price)}</span>
                <span className="text-gray-500 text-sm font-medium">
                  {property.listingType === 'rent' ? '/year' : property.listingType === 'shortlet' ? '/night' : ''}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-bold text-gray-900 text-lg mb-3 line-clamp-1 group-hover:text-blue-600 transition-colors">
            {property.title}
          </h3>

          <div className="flex items-center gap-2 text-gray-500 text-sm mb-5">
            <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-blue-600" />
            </div>
            <span className="truncate font-medium">{property.area}, {property.state}</span>
          </div>

          {/* Specs Row */}
          <div className="flex items-center gap-3 mb-5">
            {[
              { value: property.bedrooms, label: 'Beds' },
              { value: property.bathrooms, label: 'Baths' },
              { value: property.squareMeters, label: 'sqm' },
            ].filter(s => s.value).map((spec, i) => (
              <div key={i} className="flex-1 bg-gray-50 rounded-2xl p-3 text-center">
                <span className="block text-lg font-bold text-gray-900">{spec.value}</span>
                <span className="text-xs text-gray-500 font-medium">{spec.label}</span>
              </div>
            ))}
          </div>

          {/* Agent & Action */}
          <div className="flex items-center justify-between pt-5 border-t border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/25">
                {property.agentName.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">{property.agentName}</p>
                {property.isVerifiedAgent && (
                  <p className="text-xs text-blue-600 flex items-center gap-1 font-medium">
                    <BadgeCheck className="w-3 h-3" /> Verified
                  </p>
                )}
              </div>
            </div>
            <a
              href={generateWhatsAppLink(property.agentPhone, property.title)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-5 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/25 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contact</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function HomePage() {
  const [selectedProperty, setSelectedProperty] = useState<NigerianProperty | null>(null)

  const allProperties = SAMPLE_PROPERTIES.slice(0, 6)

  return (
    <div className="min-h-screen bg-[#faf6ef]">
      <SiteHeader transparent />

      <main id="main-content">
        <HeroSection />

        {/* Stats Section */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {[
                { value: 15000, suffix: '+', label: 'Active Properties', icon: Building2, color: 'blue' },
                { value: 5000, suffix: '+', label: 'Verified Agents', icon: Users, color: 'emerald' },
                { value: 50000, suffix: '+', label: 'Happy Customers', icon: Heart, color: 'rose' },
                { value: 36, suffix: '', label: 'States Covered', icon: Globe, color: 'purple' },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="relative bg-white rounded-3xl p-8 border border-gray-100 hover:border-gray-200 hover:shadow-xl hover:shadow-gray-900/5 transition-all duration-500 group overflow-hidden"
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-${stat.color}-100/50 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -translate-y-1/2 translate-x-1/2`} />

                  <div className={`w-14 h-14 rounded-2xl bg-${stat.color}-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className={`w-7 h-7 text-${stat.color}-600`} />
                  </div>
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  <p className="text-gray-500 mt-3 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Properties */}
        <section className="py-20 lg:py-28 bg-gradient-to-b from-gray-50/50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div>
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100 rounded-2xl px-4 py-2 text-sm font-semibold mb-5">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="text-amber-700">Handpicked for You</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Featured Properties
                </h2>
                <p className="text-gray-500 text-lg max-w-lg">
                  Premium verified listings from our most trusted agents
                </p>
              </div>
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-6 py-3.5 rounded-2xl font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-gray-900/20 group"
              >
                View All Properties
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allProperties.map((property, i) => (
                <PropertyCard key={property.id} property={property} index={i} onSelect={setSelectedProperty} />
              ))}
            </div>
          </div>
        </section>

        {/* Browse by Location */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-5">
                Explore Top Locations
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                Find your perfect home in Nigeria&apos;s most desirable neighborhoods
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { name: 'Lekki', state: 'Lagos', count: 2450, image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400' },
                { name: 'Victoria Island', state: 'Lagos', count: 1820, image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400' },
                { name: 'Ikoyi', state: 'Lagos', count: 980, image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400' },
                { name: 'Maitama', state: 'Abuja', count: 1240, image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400' },
                { name: 'Wuse', state: 'Abuja', count: 890, image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400' },
                { name: 'Ajah', state: 'Lagos', count: 1560, image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400' },
              ].map((loc) => (
                <Link
                  key={loc.name}
                  href={`/properties?location=${loc.name}`}
                  className="group relative rounded-3xl overflow-hidden aspect-[3/4] bg-gray-200"
                >
                  <Image
                    src={loc.image}
                    alt={loc.name}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" />
                  <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/20 transition-colors duration-500" />
                  <div className="absolute inset-0 flex flex-col justify-end p-5">
                    <h3 className="font-bold text-white text-xl mb-1 group-hover:translate-y-0 translate-y-1 transition-transform duration-300">{loc.name}</h3>
                    <p className="text-white/70 text-sm font-medium">{loc.count.toLocaleString()} listings</p>
                  </div>
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us - Bento Grid */}
        <section className="py-20 lg:py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-2xl px-4 py-2 text-sm font-semibold mb-5 shadow-sm">
                <Zap className="w-4 h-4 text-blue-600" />
                <span className="text-gray-700">Why Ancerlarins</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-5">
                Built for Modern Home Seekers
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                Experience the future of property search in Nigeria
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Shield,
                  title: 'Verified Listings',
                  description: 'Every property undergoes strict verification. No fake listings, no scams—just real properties from real agents.',
                  gradient: 'from-[#1e2a4a] to-[#141e35]'
                },
                {
                  icon: MessageCircle,
                  title: 'Instant WhatsApp',
                  description: 'Connect directly with agents via WhatsApp. Get responses in minutes, schedule viewings instantly.',
                  gradient: 'from-[#c4a265] to-[#a88b4a]'
                },
                {
                  icon: BadgeCheck,
                  title: 'Trusted Agents',
                  description: 'Work with verified professionals who have proven track records and genuine reviews.',
                  gradient: 'from-[#f0d9a0] to-[#c4a265]'
                },
                {
                  icon: Bot,
                  title: 'AI-Powered Search',
                  description: 'Our smart algorithms learn your preferences and show you the most relevant properties first.',
                  gradient: 'from-[#1e2a4a] to-[#c4a265]'
                },
                {
                  icon: Lock,
                  title: 'Secure & Private',
                  description: 'Your data is encrypted and never shared. Browse with complete peace of mind.',
                  gradient: 'from-[#141e35] to-[#1e2a4a]'
                },
                {
                  icon: TrendingUp,
                  title: 'Market Insights',
                  description: 'Real-time pricing data and trends to help you make informed decisions.',
                  gradient: 'from-[#c4a265] to-[#1e2a4a]'
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="group relative bg-white rounded-3xl p-8 border border-gray-100 hover:border-gray-200 hover:shadow-2xl hover:shadow-gray-900/5 transition-all duration-500 overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />

                  <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="relative text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-800">{feature.title}</h3>
                  <p className="relative text-gray-500 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative bg-gradient-to-br from-[#141e35] via-[#141e35] to-[#1e2a4a] rounded-[3rem] overflow-hidden">
              <div className="absolute inset-0">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1e2a4a]/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#f0d9a0]/20 rounded-full blur-3xl" />
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                  backgroundSize: '40px 40px'
                }} />
              </div>

              <div className="relative px-8 py-20 lg:px-20 lg:py-28">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-2 text-sm font-semibold mb-8">
                    <Sparkles className="w-4 h-4 text-[#f0d9a0]" />
                    <span className="text-white/90">For Property Agents</span>
                  </div>

                  <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight">
                    Grow Your Real Estate Business
                  </h2>
                  <p className="text-gray-400 text-xl mb-10 max-w-xl leading-relaxed">
                    Join 5,000+ agents already listing on Ancerlarins. Reach millions of potential clients and close more deals.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 mb-12">
                    <Link
                      href="/register"
                      className="inline-flex items-center justify-center gap-3 bg-white text-gray-900 hover:bg-gray-100 px-8 py-5 rounded-2xl font-bold transition-all duration-300 hover:shadow-2xl hover:shadow-white/20 group"
                    >
                      Start Listing Free
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                      href="/agents"
                      className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-xl text-white hover:bg-white/20 px-8 py-5 rounded-2xl font-bold transition-all border border-white/10"
                    >
                      Learn More
                    </Link>
                  </div>

                  <div className="flex flex-wrap gap-x-8 gap-y-4">
                    {[
                      { icon: CheckCircle2, label: 'Free to list' },
                      { icon: BadgeCheck, label: 'Verification badge' },
                      { icon: MessageCircle, label: 'WhatsApp leads' },
                      { icon: TrendingUp, label: 'Analytics dashboard' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-300">
                        <item.icon className="w-5 h-5 text-[#f0d9a0]" />
                        <span className="font-medium">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#141e35] text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center mb-6">
                <Image
                  src="/images/logo-white.png"
                  alt="Ancerlarins"
                  width={100}
                  height={147}
                  className="h-16 w-auto object-contain"
                />
              </Link>
              <p className="text-gray-400 mb-8 leading-relaxed max-w-sm">
                Nigeria&apos;s most trusted property platform. Find verified homes for rent, sale, and short let with confidence.
              </p>
              <div className="flex gap-3">
                {['Twitter', 'Instagram', 'Facebook', 'LinkedIn'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-11 h-11 bg-[#1e2a4a] hover:bg-[#1e2a4a]/80 rounded-2xl flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                  >
                    <span className="sr-only">{social}</span>
                    <Globe className="w-5 h-5 text-gray-400" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Explore</h4>
              <ul className="space-y-4 text-gray-400">
                <li><Link href="/properties?type=rent" className="hover:text-white transition-colors">Rent Properties</Link></li>
                <li><Link href="/properties?type=sale" className="hover:text-white transition-colors">Buy Properties</Link></li>
                <li><Link href="/properties?type=shortlet" className="hover:text-white transition-colors">Short Let</Link></li>
                <li><Link href="/agents" className="hover:text-white transition-colors">Find Agents</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Top Locations</h4>
              <ul className="space-y-4 text-gray-400">
                <li><Link href="/properties?location=Lekki" className="hover:text-white transition-colors">Lekki, Lagos</Link></li>
                <li><Link href="/properties?location=Victoria Island" className="hover:text-white transition-colors">Victoria Island</Link></li>
                <li><Link href="/properties?location=Maitama" className="hover:text-white transition-colors">Maitama, Abuja</Link></li>
                <li><Link href="/properties?location=Port Harcourt" className="hover:text-white transition-colors">Port Harcourt</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Support</h4>
              <ul className="space-y-4 text-gray-400">
                <li><Link href="/help" className="hover:text-white transition-colors">Help Center</Link></li>
                <li><Link href="/safety" className="hover:text-white transition-colors">Safety Tips</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              &copy; 2026 Ancerlarins. All rights reserved.
            </p>
            <div className="flex items-center gap-3 text-gray-500 text-sm">
              <span>Made in Nigeria</span>
            </div>
          </div>
        </div>
      </footer>

      <PropertyModal property={selectedProperty} onClose={() => setSelectedProperty(null)} />
    </div>
  )
}
