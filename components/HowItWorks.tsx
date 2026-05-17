'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    step: '01',
    icon: '📱',
    title: 'Call or WhatsApp',
    description: 'Reach us instantly via WhatsApp or phone. Describe your issue and we confirm in minutes.',
  },
  {
    step: '02',
    icon: '🚗',
    title: 'Technician Visits',
    description: 'Our licensed plumber arrives within 30 minutes for emergencies — fully equipped.',
  },
  {
    step: '03',
    icon: '✅',
    title: 'Problem Fixed',
    description: 'We fix the issue with quality parts, clean up, and give you a service guarantee.',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#f97316] font-semibold text-sm uppercase tracking-wider">Simple Process</span>
          <h2 className="text-4xl font-extrabold text-[#1e3a8a] mt-2">How It Works</h2>
          <p className="text-gray-500 mt-4 max-w-md mx-auto">
            From your first message to a fixed pipe — we keep it fast and hassle-free.
          </p>
        </div>

        <div className="relative flex flex-col md:flex-row items-start justify-center gap-0 md:gap-0">
          {steps.map((step, idx) => (
            <div key={step.step} className="flex flex-col md:flex-row items-center flex-1">
              {/* Step card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2, ease: [0.25, 0.46, 0.45, 0.94] as const }}
                className="bg-[#f8fafc] rounded-2xl border border-blue-100 p-8 flex flex-col items-center text-center w-full max-w-xs mx-auto"
              >
                <div className="w-14 h-14 rounded-full bg-[#1e3a8a] text-white flex items-center justify-center text-lg font-bold mb-4 shadow-lg">
                  {step.step}
                </div>
                <div className="text-4xl mb-3">{step.icon}</div>
                <h3 className="text-xl font-bold text-[#1e3a8a] mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.description}</p>
                {idx === 1 && (
                  <span className="mt-3 bg-[#f97316] text-white text-xs font-bold px-3 py-1 rounded-full">
                    ⚡ 30 min for emergencies
                  </span>
                )}
              </motion.div>

              {/* Arrow between steps */}
              {idx < steps.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, scaleX: 0 }}
                  whileInView={{ opacity: 1, scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.2 + 0.3, ease: [0.25, 0.46, 0.45, 0.94] as const }}
                  className="hidden md:flex items-center justify-center mx-4 text-[#f97316] text-3xl flex-shrink-0"
                  style={{ transformOrigin: 'left' }}
                >
                  →
                </motion.div>
              )}

              {/* Mobile down arrow */}
              {idx < steps.length - 1 && (
                <div className="md:hidden flex justify-center my-3 text-[#f97316] text-2xl">↓</div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const }}
          className="text-center mt-12"
        >
          <a
            href={`https://wa.me/919876555555?text=${encodeURIComponent('Hi QuickFix! I need plumbing help urgently.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#25D366] hover:bg-green-500 text-white font-bold px-10 py-4 rounded-full text-lg transition-all shadow-lg"
          >
            Start Now — WhatsApp Us
          </a>
        </motion.div>
      </div>
    </section>
  )
}
