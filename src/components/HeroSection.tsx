'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Phone } from 'lucide-react'

const slides = [
  {
    image: '/images/hero1.jpg',
    tag: 'Safe Transportation',
    heading1: 'Reliable',
    heading2: 'Transportation',
    heading3: 'Services',
    sub: 'Timely & secure delivery across Tamilnadu, Kerala, Karnataka & Andhra.',
  },
  {
    image: '/images/hero2.jpg',
    tag: 'We Are Professionals',
    heading1: 'We Make',
    heading2: 'Moving',
    heading3: 'Easily',
    sub: 'Trusted by 1000+ families for safe and hassle-free relocation.',
  },
  {
    image: '/images/hero3.jpg',
    tag: 'Professional Packing',
    heading1: 'Professional',
    heading2: 'Packing',
    heading3: 'Services',
    sub: 'High-quality packing materials to ensure safe transportation.',
  },
]

const trustBadges = [
  '✔ Safe & Secure',
  '✔ On Time Delivery',
  '✔ Open 24x7',
  '✔ Customer Satisfaction',
]

export default function HeroSection() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const goNext = useCallback(() => {
    setDirection(1)
    setCurrent((c) => (c + 1) % slides.length)
  }, [])

  const goPrev = useCallback(() => {
    setDirection(-1)
    setCurrent((c) => (c - 1 + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(goNext, 5000)
    return () => clearInterval(timer)
  }, [goNext])

  const slide = slides[current]

  return (
    <section className="w-full">

      {/* Hero Slider */}
      <div className="relative w-full min-h-[100svh] overflow-hidden">

        {/* Background Images */}
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.image}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            className="absolute inset-0"
            style={{
              backgroundImage: `url('${slide.image}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          />
        </AnimatePresence>

        {/* Strong gradient overlay — text won't disturb bg */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
        {/* Extra bottom gradient for mobile */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 lg:px-16 min-h-[100svh] flex flex-col justify-center pt-24 pb-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="max-w-xl md:max-w-2xl"
            >
              {/* Tag */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center gap-3 mb-4 md:mb-5"
              >
                <div className="w-6 md:w-8 h-[2px] bg-[#CC0000]" />
                <span className="text-white/90 font-bold text-xs uppercase tracking-[3px] md:tracking-[4px]">
                  {slide.tag}
                </span>
              </motion.div>

              {/* Heading */}
              <h1 className="font-extrabold leading-none mb-4 md:mb-5 uppercase">
                <motion.span
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl block"
                  style={{ textShadow: "2px 2px 12px rgba(0,0,0,0.8)" }}
                >
                  {slide.heading1}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="text-[#CC0000] text-4xl sm:text-5xl md:text-6xl lg:text-7xl block"
                  style={{ textShadow: "2px 2px 12px rgba(0,0,0,0.9)" }}
                >
                  {slide.heading2}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl block"
                  style={{ textShadow: "2px 2px 12px rgba(0,0,0,0.8)" }}
                >
                  {slide.heading3}
                </motion.span>
              </h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="text-white/80 text-sm md:text-base max-w-sm md:max-w-md mb-6 md:mb-8 leading-relaxed"
                style={{ textShadow: "1px 1px 6px rgba(0,0,0,0.8)" }}
              >
                {slide.sub}
              </motion.p>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="flex flex-wrap gap-3 md:gap-4 mb-8 md:mb-10"
              >
                <Link
                  href="/contact#quote-form"
                  className="group relative overflow-hidden bg-[#CC0000] text-white font-bold uppercase tracking-widest text-xs md:text-sm px-6 md:px-8 py-3 md:py-4 flex items-center gap-2"
                >
                  <span className="relative z-10">Get Free Quote</span>
                  <ChevronRight size={16} className="relative z-10" />
                  <span className="absolute inset-0 bg-[#aa0000] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                </Link>

                
              <a    href="tel:8531991999"
                  className="border border-white/60 text-white font-bold uppercase tracking-widest text-xs md:text-sm px-6 md:px-8 py-3 md:py-4 flex items-center gap-2 hover:bg-white hover:text-[#1a237e] transition-all duration-300 backdrop-blur-sm"
                >
                  <Phone size={14} />
                  Call Now
                </a>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="flex flex-wrap gap-3 md:gap-5"
              >
                {trustBadges.map((item) => (
                  <span
                    key={item}
                    className="text-white/80 text-xs font-semibold backdrop-blur-sm bg-black/20 px-2 py-1 rounded-sm"
                  >
                    {item}
                  </span>
                ))}
              </motion.div>

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Left Arrow */}
        <button
          onClick={goPrev}
          className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-30 w-9 h-9 md:w-11 md:h-11 rounded-full bg-black/20 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#CC0000] hover:border-[#CC0000] transition-all duration-300"
        >
          <ChevronLeft size={18} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={goNext}
          className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-30 w-9 h-9 md:w-11 md:h-11 rounded-full bg-black/20 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#CC0000] hover:border-[#CC0000] transition-all duration-300"
        >
          <ChevronRight size={18} />
        </button>

        {/* Dot Indicators */}
        <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2 md:gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > current ? 1 : -1)
                setCurrent(i)
              }}
              className={`transition-all duration-500 rounded-full ${
                i === current
                  ? 'bg-[#CC0000] w-6 md:w-8 h-2'
                  : 'bg-white/40 w-2 h-2 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        {/* Slide Counter — desktop only */}
        <div className="absolute bottom-6 md:bottom-8 right-6 md:right-8 z-30 hidden md:flex items-center gap-2">
          <span className="text-white font-bold text-lg">
            {String(current + 1).padStart(2, '0')}
          </span>
          <div className="w-6 h-[1px] bg-white/40" />
          <span className="text-white/40 text-sm">
            {String(slides.length).padStart(2, '0')}
          </span>
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/10 z-30">
          <motion.div
            key={current}
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 5, ease: "linear" }}
            className="h-full bg-[#CC0000]"
          />
        </div>

      </div>

      {/* Scrolling Marquee */}
      <div className="bg-[#1a1a6e] py-2.5 overflow-hidden w-full border-t-2 border-[#CC0000]">
        <div className="marquee-track">
          {[...Array(3)].map((_, i) => (
            <span key={i} className="marquee-item">
              🚚 Tamilnadu | Kerala | Karnataka | Andhra | All Vehicle Supplies &nbsp;&nbsp;&nbsp;
              ⭐ Safe & Secure Transportation &nbsp;&nbsp;&nbsp;
              🕐 Open 24x7 &nbsp;&nbsp;&nbsp;
              📦 Packing & Moving Experts &nbsp;&nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        .marquee-track {
          display: flex;
          white-space: nowrap;
          width: max-content;
          animation: marquee 25s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
        .marquee-item {
          color: white;
          font-weight: 700;
          font-size: 13px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 0 24px;
          flex-shrink: 0;
        }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>

    </section>
  )
}