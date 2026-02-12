'use client'

import { useState, useEffect, useRef, Fragment } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Dialog, Transition, TransitionChild, DialogPanel } from '@headlessui/react'
import {
  ChevronDown,
  Menu,
  X,
  Sparkles,
  ChevronRight,
  MapPin,
  Building2,
} from 'lucide-react'
import { NAV_ITEMS, type NavItem } from './nav-data'

interface SiteHeaderProps {
  transparent?: boolean
}

function NavDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setOpen(true)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setOpen(false), 150)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setOpen((prev) => !prev)
    }
    if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  if (!item.children) return null

  const isMega = item.children.length > 1

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        aria-haspopup="true"
        aria-expanded={open}
        className="flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 text-white/80 hover:text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e2a4a]"
      >
        {item.label}
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <Transition
        show={open}
        as={Fragment}
        enter="transition ease-out duration-200"
        enterFrom="opacity-0 translate-y-1"
        enterTo="opacity-100 translate-y-0"
        leave="transition ease-in duration-150"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 translate-y-1"
      >
        <div
          role="menu"
          className={`absolute top-full left-0 mt-1 bg-white rounded-2xl shadow-2xl shadow-black/10 border border-gray-100 overflow-hidden z-50 ${
            isMega ? 'w-[480px] p-5' : 'w-56 p-3'
          }`}
        >
          <div className={isMega ? 'grid grid-cols-2 gap-6' : ''}>
            {item.children.map((group) => (
              <div key={group.title}>
                <p className="px-2 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {group.title}
                </p>
                <div className="space-y-0.5">
                  {group.items.map((subItem) => (
                    <Link
                      key={subItem.href}
                      href={subItem.href}
                      role="menuitem"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors duration-150 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265]"
                    >
                      <div className="w-7 h-7 rounded-lg bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                        {group.title.includes('Location') || group.title.includes('City') ? (
                          <MapPin className="w-3.5 h-3.5 text-gray-400 group-hover:text-blue-600" />
                        ) : (
                          <Building2 className="w-3.5 h-3.5 text-gray-400 group-hover:text-blue-600" />
                        )}
                      </div>
                      <span className="font-medium">{subItem.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-gray-100">
            <Link
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-2.5 py-2 rounded-xl text-sm font-semibold text-[#1e2a4a] hover:bg-gray-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265]"
            >
              View all {item.label.toLowerCase()} properties
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </Transition>
    </div>
  )
}

function MobileAccordion({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false)

  if (!item.children) {
    return (
      <Link
        href={item.href}
        className="flex items-center gap-2 px-4 py-3.5 text-white/90 font-medium rounded-xl hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265]"
      >
        {item.icon === 'sparkles' && <Sparkles className="w-4 h-4 text-[#c4a265]" />}
        {item.label}
      </Link>
    )
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full flex items-center justify-between px-4 py-3.5 text-white/90 font-medium rounded-xl hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265]"
      >
        {item.label}
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="ml-4 mb-2 space-y-1">
          {item.children.map((group) => (
            <div key={group.title}>
              <p className="px-4 py-1.5 text-xs font-semibold text-white/40 uppercase tracking-wider">
                {group.title}
              </p>
              {group.items.map((subItem) => (
                <Link
                  key={subItem.href}
                  href={subItem.href}
                  className="block px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265]"
                >
                  {subItem.label}
                </Link>
              ))}
            </div>
          ))}
          <Link
            href={item.href}
            className="block px-4 py-2.5 text-sm font-semibold text-[#c4a265] hover:text-[#f0d9a0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265]"
          >
            View all &rarr;
          </Link>
        </div>
      )}
    </div>
  )
}

export function SiteHeader({ transparent = false }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isTransparent = transparent && !scrolled

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? 'bg-transparent'
          : 'bg-[#1e2a4a] shadow-lg shadow-black/10'
      }`}
    >
      {/* Skip Navigation */}
      <a
        href="#main-content"
        className="skip-nav"
      >
        Skip to main content
      </a>

      <nav aria-label="Main navigation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265] rounded-lg"
          >
            <Image
              src="/images/logo-white.png"
              alt=""
              width={80}
              height={118}
              className="h-10 w-auto object-contain"
              priority
            />
            <span className="text-lg font-bold tracking-tight text-white">
              Ancerlarins
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <NavDropdown key={item.label} item={item} />
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e2a4a]"
                >
                  {item.icon === 'sparkles' && (
                    <Sparkles className="w-4 h-4 text-[#c4a265]" />
                  )}
                  {item.label}
                </Link>
              )
            )}
          </div>

          {/* Auth Buttons */}
          <div className="hidden lg:flex items-center gap-2">
            <Link
              href="/login"
              className="px-4 py-2 text-sm text-white/80 hover:text-white font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265] rounded-lg"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-5 py-2.5 bg-gradient-to-r from-[#f0d9a0] to-[#c4a265] hover:from-[#f5e6c8] hover:to-[#f0d9a0] text-[#1e2a4a] rounded-xl text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#c4a265]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e2a4a]"
            >
              List Property
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className="lg:hidden p-2 text-white/80 hover:bg-white/10 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265]"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <Transition show={mobileMenuOpen} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-50 lg:hidden"
          onClose={setMobileMenuOpen}
        >
          {/* Backdrop */}
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
          </TransitionChild>

          {/* Panel */}
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="translate-x-full"
            enterTo="translate-x-0"
            leave="ease-in duration-200"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-full"
          >
            <DialogPanel className="fixed inset-y-0 right-0 w-full max-w-sm bg-[#141e35] shadow-2xl overflow-y-auto">
              {/* Close Button */}
              <div className="flex items-center justify-between px-4 h-16 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Image
                    src="/images/logo-white.png"
                    alt=""
                    width={70}
                    height={103}
                    className="h-8 w-auto object-contain"
                  />
                  <span className="text-base font-bold tracking-tight text-white">
                    Ancerlarins
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 text-white/80 hover:bg-white/10 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265]"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Nav Items */}
              <div className="px-2 py-4 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <MobileAccordion key={item.label} item={item} />
                ))}
              </div>

              {/* Auth */}
              <div className="px-4 py-6 mt-auto border-t border-white/10 space-y-3">
                <Link
                  href="/login"
                  className="block w-full py-3 text-center text-white/80 font-medium rounded-xl border border-white/20 hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265]"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="block w-full py-3 text-center bg-gradient-to-r from-[#f0d9a0] to-[#c4a265] text-[#1e2a4a] font-semibold rounded-xl hover:shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265]"
                >
                  List Property
                </Link>
              </div>
            </DialogPanel>
          </TransitionChild>
        </Dialog>
      </Transition>
    </header>
  )
}
