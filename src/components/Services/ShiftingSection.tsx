'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Home } from 'lucide-react'

const points = [
  'Reliable relocation for homes, offices & commercial spaces',
  'Complete shifting solution from start to finish',
  'Furniture disassembly and reassembly at new location',
  'Handles both local and long-distance shifting efficiently',
  'Dedicated team assigned for each shifting project',
  'Minimal disruption to your daily routine during shifting',
]

export default function ShiftingSection() {
  return (
    <section id="shifting" className="py-20 bg-gray-50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-red-50 text-[#cc0000] px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Home size={16} />
            Our Services
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a1a6e] mb-4">
            Household & Office Shifting
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-base">
            We provide reliable relocation services for homes, offices, and
            commercial spaces — handling both local and long-distance moves efficiently.
          </p>
          <div className="mt-4 h-1 w-20 bg-[#cc0000] mx-auto rounded-full" />
        </motion.div>

        {/* Content Grid - Image on RIGHT */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left - Points */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4"
          >
            {points.map((point, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3 bg-white hover:bg-red-50 transition-colors duration-200 p-4 rounded-xl border border-gray-100 hover:border-red-100"
              >
                <CheckCircle2 size={20} className="text-[#cc0000] mt-0.5 shrink-0" />
                <p className="text-gray-700 text-sm font-medium">{point}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Right - Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-[#1a1a6e] to-[#cc0000] p-1 rounded-2xl shadow-2xl">
              <div className="bg-white rounded-xl overflow-hidden">
                <div className="bg-gradient-to-br from-blue-50 to-red-50 h-80 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">🏠</div>
                    <p className="text-[#1a1a6e] font-bold text-xl">Household & Office Shifting</p>
                    <p className="text-gray-500 text-sm mt-1">Local • Long-distance • Efficient</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Badge */}
            <div className="absolute -bottom-4 -left-4 bg-[#1a1a6e] text-white px-4 py-2 rounded-xl shadow-lg text-sm font-bold">
              End-to-End Service
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}