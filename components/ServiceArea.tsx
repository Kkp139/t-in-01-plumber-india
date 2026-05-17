'use client'

import { motion } from 'framer-motion'

const mumbaiAreas = [
  'Bandra', 'Andheri', 'Juhu', 'Powai', 'Borivali', 'Kandivali',
  'Malad', 'Goregaon', 'Versova', 'Santacruz', 'Kurla', 'Dadar',
  'Worli', 'Nariman Point', 'Colaba', 'Chembur', 'Mulund', 'Thane',
  'Vashi', 'Belapur', 'Vikhroli', 'Ghatkopar', 'Kalyan', 'Dombivli',
]

const ahmedabadAreas = [
  'Navrangpura', 'Satellite', 'Vastrapur', 'Bodakdev', 'Prahlad Nagar',
  'Maninagar', 'Vastral', 'Chandkheda', 'Motera', 'Gota',
]

export default function ServiceArea() {
  return (
    <section id="service-area" className="py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-[#f97316] font-semibold text-sm uppercase tracking-wider">Coverage</span>
          <h2 className="text-4xl font-extrabold text-[#1e3a8a] mt-2">We Cover Mumbai &amp; Surrounding Areas</h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Our plumbers are stationed across Mumbai for 30-minute emergency response. We also cover Ahmedabad.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left: areas */}
          <div>
            {/* Mumbai */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#1e3a8a] flex items-center justify-center text-white font-bold text-sm">
                  MU
                </div>
                <div>
                  <h3 className="font-bold text-[#1e3a8a] text-lg">Mumbai</h3>
                  <p className="text-gray-400 text-xs">24/7 Emergency • 30-min response</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {mumbaiAreas.map((area) => (
                  <span
                    key={area}
                    className="bg-blue-50 text-[#1e3a8a] text-xs font-medium px-3 py-1 rounded-full border border-blue-100"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Ahmedabad */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#f97316] flex items-center justify-center text-white font-bold text-sm">
                  AH
                </div>
                <div>
                  <h3 className="font-bold text-[#1e3a8a] text-lg">Ahmedabad</h3>
                  <p className="text-gray-400 text-xs">Same-day service available</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {ahmedabadAreas.map((area) => (
                  <span
                    key={area}
                    className="bg-orange-50 text-orange-700 text-xs font-medium px-3 py-1 rounded-full border border-orange-100"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <p className="text-gray-400 text-xs mt-4">
                * Not in our list? WhatsApp us — we likely cover your area too.
              </p>
            </motion.div>

            {/* Emergency note */}
            <div className="mt-6 bg-[#1e3a8a] text-white rounded-2xl p-5 flex items-start gap-3">
              <span className="text-2xl">🚨</span>
              <div>
                <div className="font-bold mb-1">Emergency? We&apos;re already near you.</div>
                <div className="text-blue-200 text-sm">
                  Our plumbers are stationed across Mumbai suburbs. Average response time: 28 minutes.
                </div>
              </div>
            </div>
          </div>

          {/* Right: Google Maps embed */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] as const }}
            className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 h-96 lg:h-full min-h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995!3d19.08250485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="QuickFix Plumbing service area — Mumbai"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
