'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export default function ShiftingHero() {
  return (
    <section className="relative w-full flex flex-col justify-end">

      {/* Image */}
      <div className="relative w-full h-[300px] md:h-[500px]">
        <Image
          src="/images/shifiting3.webp"
          alt="Household and Office Shifting Service"
          fill
          className="object-cover object-center"
          priority
        />

        {/* Bottom Gradient only */}
        <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />

        {/* Title over image */}
        <div className="absolute bottom-6 left-0 right-0 z-20 max-w-7xl mx-auto px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-extrabold text-white leading-tight"
          >
            Household & Office{' '}
            <span className="text-[#cc0000]">Shifting</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/80 text-sm md:text-lg mt-2 max-w-xl"
          >
            Reliable relocation services for homes, offices and
            commercial spaces — local and long-distance.
          </motion.p>
        </div>
      </div>

      {/* Breadcrumb Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-[#1a1a6e] w-full py-3 px-6"
      >
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm text-white/70 font-medium">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight size={14} className="text-[#cc0000]" />
          <Link href="/services" className="hover:text-white transition-colors">
            Services
          </Link>
          <ChevronRight size={14} className="text-[#cc0000]" />
          <span className="text-white font-semibold">Household & Office Shifting</span>
        </div>
      </motion.div>

    </section>
  )
}
