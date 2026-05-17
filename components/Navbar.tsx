'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const phone = '+919876555555'
  const phoneDisplay = '+91 98765 55555'
  const waMessage = encodeURIComponent('Hi QuickFix! I need plumbing help urgently.')
  const waLink = `https://wa.me/${phone}?text=${waMessage}`

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Service Area', href: '#service-area' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Book Now', href: '#booking' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Emergency strip */}
      <div className="bg-[#f97316] text-white text-center py-2 px-4 text-sm font-semibold">
        🚨 Pipe Burst? Call Now — 24/7 Emergency Plumbing{' '}
        <a href={`tel:${phone}`} className="underline font-bold ml-1">
          {phoneDisplay}
        </a>
      </div>

      {/* Main navbar */}
      <nav className="bg-[#1e3a8a] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl">
              <span>🔧</span>
              <span>QuickFix Plumbing</span>
            </Link>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-blue-100 hover:text-white font-medium transition-colors text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-500 transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.128.555 4.122 1.528 5.855L0 24l6.335-1.502A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.806 9.806 0 01-5.013-1.374l-.36-.213-3.76.892.949-3.663-.235-.376A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
                </svg>
                WhatsApp
              </a>
              <a
                href={`tel:${phone}`}
                className="bg-[#f97316] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-orange-400 transition-colors"
              >
                📞 Call Now
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <div className="space-y-1.5">
                <span className={`block h-0.5 w-6 bg-white transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`block h-0.5 w-6 bg-white transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
                <span className={`block h-0.5 w-6 bg-white transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#1e3a8a] border-t border-blue-700 px-4 pb-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-blue-100 hover:text-white py-2 font-medium"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 mt-3">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-4 py-2 rounded-full text-sm font-semibold text-center"
              >
                WhatsApp Us
              </a>
              <a
                href={`tel:${phone}`}
                className="bg-[#f97316] text-white px-4 py-2 rounded-full text-sm font-semibold text-center"
              >
                📞 Call Now
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
