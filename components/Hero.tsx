'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

function useCounter(target: number, duration: number = 2000) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
        }
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    let start = 0
    const increment = target / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [started, target, duration])

  return { count, ref }
}

function StatCard({
  value,
  label,
  suffix = '',
}: {
  value: number
  label: string
  suffix?: string
}) {
  const { count, ref } = useCounter(value)
  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl font-bold text-white">
        {count}
        {suffix}
      </div>
      <div className="text-blue-200 text-sm mt-1">{label}</div>
    </div>
  )
}

export default function Hero() {
  const phone = '+919876555555'
  const waMessage = encodeURIComponent('Hi QuickFix! I need plumbing help urgently.')
  const waLink = `https://wa.me/${phone}?text=${waMessage}`

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  }

  const ease = [0.25, 0.46, 0.45, 0.94] as const

  return (
    <section className="relative bg-gradient-to-br from-[#1e3a8a] via-[#1e40af] to-[#1d4ed8] text-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-blue-300 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-orange-400 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left column */}
          <div>
            {/* Trust badges */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.5, ease }}
              className="flex flex-wrap gap-2 mb-6"
            >
              {['✓ Licensed', '✓ Insured', '✓ Same Day'].map((badge) => (
                <span
                  key={badge}
                  className="bg-white/10 border border-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full"
                >
                  {badge}
                </span>
              ))}
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.1, ease }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
            >
              Pipe Burst?{' '}
              <span className="text-[#f97316]">We&apos;re 30 Min Away</span>
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.2, ease }}
              className="text-blue-100 text-lg mb-4"
            >
              Licensed &amp; insured plumbers serving Mumbai and Ahmedabad. Available 24/7 for
              emergencies. WhatsApp us for an instant quote — no call waiting.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.3, ease }}
              className="flex flex-col sm:flex-row gap-4 mt-8"
            >
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-green-500 text-white font-bold px-8 py-4 rounded-full text-lg transition-all shadow-lg hover:shadow-green-500/30 hover:scale-105 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.128.555 4.122 1.528 5.855L0 24l6.335-1.502A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.806 9.806 0 01-5.013-1.374l-.36-.213-3.76.892.949-3.663-.235-.376A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
                </svg>
                WhatsApp for Instant Quote
              </a>
              <a
                href={`tel:${phone}`}
                className="bg-[#f97316] hover:bg-orange-400 text-white font-bold px-8 py-4 rounded-full text-lg transition-all shadow-lg hover:shadow-orange-500/30 hover:scale-105 flex items-center justify-center gap-2"
              >
                📞 Call Now
              </a>
            </motion.div>
          </div>

          {/* Right column — stat card */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.4, ease }}
            className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 shadow-2xl"
          >
            <div className="grid grid-cols-2 gap-8">
              <StatCard value={500} label="Jobs Completed" suffix="+" />
              <StatCard value={10} label="Years Experience" suffix=" Yrs" />
              <div className="text-center">
                <div className="text-3xl font-bold text-white">4.8★</div>
                <div className="text-blue-200 text-sm mt-1">Google Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#f97316]">24/7</div>
                <div className="text-blue-200 text-sm mt-1">Emergency Service</div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/20 pt-6">
              <div className="flex items-center gap-3 text-blue-100 text-sm">
                <div className="w-3 h-3 rounded-full bg-[#25D366] animate-pulse" />
                <span>Currently responding to emergencies in Mumbai &amp; Ahmedabad</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 80L60 69.3C120 58.7 240 37.3 360 32C480 26.7 600 37.3 720 42.7C840 48 960 48 1080 42.7C1200 37.3 1320 26.7 1380 21.3L1440 16V80H0Z"
            fill="#f8fafc"
          />
        </svg>
      </div>
    </section>
  )
}
