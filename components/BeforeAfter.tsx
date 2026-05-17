'use client'

import { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'

const jobs = [
  {
    id: 1,
    title: 'Burst Pipe Repair',
    before: {
      label: 'Before',
      gradient: 'from-red-900 via-red-700 to-red-500',
      icon: '💥',
      desc: 'Burst pipe causing water damage',
      details: ['Visible cracks in pipe', 'Water seeping through walls', 'Structural damage risk'],
    },
    after: {
      label: 'After',
      gradient: 'from-blue-900 via-blue-700 to-blue-500',
      icon: '✅',
      desc: 'Pipe fully repaired & sealed',
      details: ['New joint installed', 'Tested at high pressure', '1-year guarantee'],
    },
  },
  {
    id: 2,
    title: 'Old Tap Replacement',
    before: {
      label: 'Before',
      gradient: 'from-gray-800 via-gray-600 to-gray-400',
      icon: '🔴',
      desc: 'Worn tap dripping constantly',
      details: ['Constant drip', 'Rusty handles', 'Wasting 100L/day'],
    },
    after: {
      label: 'After',
      gradient: 'from-teal-800 via-teal-600 to-teal-400',
      icon: '✨',
      desc: 'Brand new mixer tap fitted',
      details: ['Smooth flow control', 'Chrome finish', 'Zero leakage'],
    },
  },
  {
    id: 3,
    title: 'Bathroom Fitting',
    before: {
      label: 'Before',
      gradient: 'from-yellow-900 via-yellow-700 to-yellow-500',
      icon: '🚧',
      desc: 'Old bathroom with broken fittings',
      details: ['Cracked basin', 'Leaking flush', 'No hot water'],
    },
    after: {
      label: 'After',
      gradient: 'from-indigo-800 via-indigo-600 to-indigo-400',
      icon: '🏆',
      desc: 'Complete bathroom overhaul',
      details: ['New sanitaryware', 'Working shower', 'Concealed pipework'],
    },
  },
]

function DragSlider({
  before,
  after,
}: {
  before: (typeof jobs)[0]['before']
  after: (typeof jobs)[0]['after']
}) {
  const [position, setPosition] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const pct = Math.min(100, Math.max(0, (x / rect.width) * 100))
    setPosition(pct)
  }, [])

  const onMouseDown = () => {
    isDragging.current = true
  }
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return
    updatePosition(e.clientX)
  }
  const onMouseUp = () => {
    isDragging.current = false
  }
  const onTouchMove = (e: React.TouchEvent) => {
    updatePosition(e.touches[0].clientX)
  }

  return (
    <div
      ref={containerRef}
      className="relative h-64 rounded-2xl overflow-hidden cursor-col-resize select-none"
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onTouchMove={onTouchMove}
    >
      {/* Before panel */}
      <div className={`absolute inset-0 bg-gradient-to-br ${before.gradient} flex flex-col items-center justify-center p-6 text-white`}>
        <div className="text-5xl mb-2">{before.icon}</div>
        <div className="font-bold text-lg">{before.label}</div>
        <div className="text-sm text-white/80 text-center">{before.desc}</div>
        <ul className="mt-3 space-y-1">
          {before.details.map((d) => (
            <li key={d} className="text-xs text-white/70 flex items-center gap-1">
              <span className="text-red-300">✗</span> {d}
            </li>
          ))}
        </ul>
      </div>

      {/* After panel (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${after.gradient} flex flex-col items-center justify-center p-6 text-white`}>
          <div className="text-5xl mb-2">{after.icon}</div>
          <div className="font-bold text-lg">{after.label}</div>
          <div className="text-sm text-white/80 text-center">{after.desc}</div>
          <ul className="mt-3 space-y-1">
            {after.details.map((d) => (
              <li key={d} className="text-xs text-white/70 flex items-center gap-1">
                <span className="text-green-300">✓</span> {d}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Divider handle */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
        onMouseDown={onMouseDown}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-xl flex items-center justify-center cursor-col-resize">
          <span className="text-[#1e3a8a] text-xs font-bold">⇔</span>
        </div>
      </div>
    </div>
  )
}

export default function BeforeAfter() {
  return (
    <section className="py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#f97316] font-semibold text-sm uppercase tracking-wider">Our Work</span>
          <h2 className="text-4xl font-extrabold text-[#1e3a8a] mt-2">Before &amp; After</h2>
          <p className="text-gray-500 mt-4 max-w-md mx-auto">
            Drag the slider to see the difference our plumbers make. Real jobs, real results.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job, idx) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
            >
              <DragSlider before={job.before} after={job.after} />
              <div className="p-4">
                <h3 className="font-bold text-[#1e3a8a]">{job.title}</h3>
                <p className="text-xs text-gray-400 mt-1">← Drag to compare →</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
