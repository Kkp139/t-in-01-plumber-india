'use client'

import { motion } from 'framer-motion'

const reviews = [
  {
    name: 'Ramesh Sharma',
    city: 'Bandra, Mumbai',
    job: 'Emergency Pipe Repair',
    rating: 5,
    text: 'Our kitchen pipe burst at 2am — QuickFix arrived in under 30 minutes! The technician was professional, fixed the issue fast, and cleaned up completely. Absolutely lifesaving service.',
    initials: 'RS',
    color: 'bg-blue-600',
  },
  {
    name: 'Sunita Patel',
    city: 'Andheri, Mumbai',
    job: 'Bathroom Fitting',
    rating: 5,
    text: 'Got my bathroom fully replumbed before Diwali. Excellent work — concealed pipework done perfectly, no mess left behind. Priced fairly too. Will definitely call again.',
    initials: 'SP',
    color: 'bg-purple-600',
  },
  {
    name: 'Vikram Joshi',
    city: 'Powai, Mumbai',
    job: 'Drain Cleaning',
    rating: 5,
    text: 'Had a blocked kitchen drain for weeks. QuickFix cleared it in 45 minutes with high-pressure jetting. No smell, no mess. Very satisfied — booked for regular maintenance now.',
    initials: 'VJ',
    color: 'bg-teal-600',
  },
  {
    name: 'Priya Nair',
    city: 'Juhu, Mumbai',
    job: 'Tap Replacement',
    rating: 4,
    text: 'Called them for a dripping bathroom tap that had been wasting water for months. They came same day, replaced the mixer tap with a quality fitting. Prompt and professional!',
    initials: 'PN',
    color: 'bg-pink-600',
  },
  {
    name: 'Arjun Mehta',
    city: 'Navrangpura, Ahmedabad',
    job: 'Water Tank Repair',
    rating: 5,
    text: 'Excellent service in Ahmedabad. Overhead tank had a hairline crack causing seepage. Fixed it same day with proper waterproofing. Even checked all the outlet pipes. Great value.',
    initials: 'AM',
    color: 'bg-orange-600',
  },
  {
    name: 'Deepa Reddy',
    city: 'Worli, Mumbai',
    job: 'New Construction Plumbing',
    rating: 5,
    text: 'QuickFix handled all the plumbing for our new 3BHK flat — from layout to final fitting. Very systematic, used quality ISI-marked pipes. Our builder also asked for their contact!',
    initials: 'DR',
    color: 'bg-green-600',
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={star <= rating ? 'text-yellow-400' : 'text-gray-200'}>
          ★
        </span>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-6">
          <span className="text-[#f97316] font-semibold text-sm uppercase tracking-wider">Customer Reviews</span>
          <h2 className="text-4xl font-extrabold text-[#1e3a8a] mt-2">What Our Customers Say</h2>
        </div>

        {/* Overall rating badge */}
        <div className="flex justify-center mb-12">
          <div className="bg-[#1e3a8a] text-white rounded-2xl px-8 py-4 flex items-center gap-6 shadow-xl">
            <div className="text-center">
              <div className="text-4xl font-extrabold">4.8</div>
              <div className="flex justify-center mt-1">
                <StarRating rating={5} />
              </div>
              <div className="text-blue-200 text-xs mt-1">Overall Rating</div>
            </div>
            <div className="w-px h-12 bg-blue-600" />
            <div className="text-center">
              <div className="text-2xl font-bold">500+</div>
              <div className="text-blue-200 text-xs mt-1">Google Reviews</div>
              <div className="flex items-center gap-1 mt-1">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span className="text-xs text-blue-200">Google</span>
              </div>
            </div>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="bg-[#f8fafc] rounded-2xl border border-gray-100 p-6 shadow-sm"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className={`${review.color} text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0`}>
                  {review.initials}
                </div>
                <div>
                  <div className="font-bold text-[#1e3a8a] text-sm">{review.name}</div>
                  <div className="text-gray-400 text-xs">{review.city}</div>
                  <div className="text-xs text-[#f97316] font-medium">{review.job}</div>
                </div>
              </div>
              <StarRating rating={review.rating} />
              <p className="text-gray-600 text-sm mt-3 leading-relaxed">&ldquo;{review.text}&rdquo;</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
