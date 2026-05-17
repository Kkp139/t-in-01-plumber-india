'use client'

import { motion } from 'framer-motion'

const services = [
  {
    icon: '🚨',
    title: 'Emergency Pipe Repair',
    price: '₹499',
    priceNote: 'onwards',
    description: 'Burst pipes, leaking joints, water damage — we arrive in 30 minutes, day or night.',
    features: ['30-min emergency response', 'Available 24/7', 'Leak detection', 'Burst pipe sealing'],
    emergency: true,
  },
  {
    icon: '🚿',
    title: 'Bathroom Fitting',
    price: '₹799',
    priceNote: 'onwards',
    description: 'Complete bathroom plumbing — shower, taps, flush, basin, concealed pipework.',
    features: ['New installation', 'Replacement fitting', 'Concealed pipework', 'Tile-safe work'],
    emergency: false,
  },
  {
    icon: '🌊',
    title: 'Drain Cleaning',
    price: '₹399',
    priceNote: 'per drain',
    description: 'Blocked sink, floor drain or sewer line? We clear it fast with high-pressure jetting.',
    features: ['High-pressure jetting', 'Chemical treatment', 'CCTV inspection', 'Odour removal'],
    emergency: false,
  },
  {
    icon: '💧',
    title: 'Water Tank Repair',
    price: '₹599',
    priceNote: 'onwards',
    description: 'Overhead & underground tank repair, cleaning, pump installation and motor servicing.',
    features: ['Tank crack repair', 'Tank cleaning', 'Pump installation', 'Water pressure fix'],
    emergency: false,
  },
  {
    icon: '🔧',
    title: 'Tap & Fixture Repair',
    price: '₹199',
    priceNote: 'per tap',
    description: 'Dripping taps, worn washers, broken fixtures — quick and affordable fix.',
    features: ['Tap replacement', 'Washer change', 'Mixer repair', 'Geyser fitting'],
    emergency: false,
  },
  {
    icon: '🏗️',
    title: 'New Construction Plumbing',
    price: '₹Quote',
    priceNote: 'on-site',
    description: 'Full plumbing layout for new flats and buildings — from blueprints to final fitting.',
    features: ['Blueprint planning', 'Pipe installation', 'Fixture fitting', 'Final inspection'],
    emergency: false,
  },
]

export default function Services() {
  const phone = '+919876555555'
  const waMessage = encodeURIComponent('Hi QuickFix! I need a quote for plumbing services.')
  const waLink = `https://wa.me/${phone}?text=${waMessage}`

  return (
    <section id="services" className="py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-[#f97316] font-semibold text-sm uppercase tracking-wider">What We Fix</span>
          <h2 className="text-4xl font-extrabold text-[#1e3a8a] mt-2">Plumbing Services &amp; Pricing</h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Transparent pricing, no hidden charges. WhatsApp us for a custom quote.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(30,58,138,0.15)' }}
              className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col shadow-sm cursor-default"
            >
              {service.emergency && (
                <span className="self-start bg-red-100 text-red-600 text-xs font-bold px-3 py-1 rounded-full mb-3">
                  🚨 Emergency
                </span>
              )}
              <div className="text-4xl mb-3">{service.icon}</div>
              <h3 className="text-xl font-bold text-[#1e3a8a] mb-1">{service.title}</h3>
              <div className="flex items-baseline gap-1 mb-3">
                <span className="text-2xl font-extrabold text-[#f97316]">{service.price}</span>
                <span className="text-gray-400 text-sm">{service.priceNote}</span>
              </div>
              <p className="text-gray-500 text-sm mb-4">{service.description}</p>
              <ul className="flex-1 space-y-1 mb-5">
                {service.features.map((f) => (
                  <li key={f} className="text-sm text-gray-600 flex items-center gap-2">
                    <span className="text-green-500 font-bold">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center bg-[#1e3a8a] hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
              >
                Get Quote
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
