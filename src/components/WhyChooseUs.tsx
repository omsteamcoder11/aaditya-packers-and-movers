'use client'

import { useEffect, useRef, useState } from 'react'
import { Shield, Users, Clock, ThumbsUp } from 'lucide-react'

function useInView() {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return { ref, inView }
}

const reasons = [
  {
    icon: Shield,
    title: 'Safe & Secure Transportation',
    desc: 'We ensure your belongings are packed and transported with maximum safety and care.',
  },
  {
    icon: Users,
    title: 'Experienced & Professional Team',
    desc: 'Our trained professionals handle every move with expertise and dedication.',
  },
  {
    icon: Clock,
    title: 'On Time Delivery Guaranteed',
    desc: 'We respect your time and ensure deliveries are made right on schedule.',
  },
  {
    icon: ThumbsUp,
    title: 'Customer Satisfaction is Our Priority',
    desc: 'We go above and beyond to ensure every customer is happy with our service.',
  },
]

export default function WhyChooseUs() {
  const { ref, inView } = useInView()
  const [hovered, setHovered] = useState<number | null>(null)

  const handleTap = (i: number) => {
    setHovered((prev) => (prev === i ? null : i))
  }

  return (
    <section
      className="w-full py-16 px-4 overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #1e2a8a 0%, #2a3aad 50%, #1a2070 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div
          className="text-center mb-12"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(-30px)',
            transition: 'all 0.7s ease',
          }}
        >
          <span
            className="inline-block text-white text-xs font-bold px-4 py-1 uppercase tracking-widest mb-4"
            style={{ background: '#cc0000' }}
          >
            Why Us
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-wide">
            WHY CHOOSE US
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="w-12 h-[2px]" style={{ background: '#cc0000' }} />
            <div
              className="w-3 h-3 rotate-45"
              style={{ background: '#cc0000' }}
            />
            <div className="w-12 h-[2px]" style={{ background: '#cc0000' }} />
          </div>
        </div>

        {/* Cards Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{
            border: '1px solid rgba(255,255,255,0.18)',
          }}
        >
          {reasons.map((reason, i) => (
            <div
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onTouchStart={() => handleTap(i)}
              className="relative overflow-hidden p-8 text-center cursor-pointer"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.95)',
                transition: `opacity 0.65s cubic-bezier(0.34,1.56,0.64,1) ${i * 0.15}s, transform 0.65s cubic-bezier(0.34,1.56,0.64,1) ${i * 0.15}s`,
                borderRight:
                  i < reasons.length - 1
                    ? '1px solid rgba(255,255,255,0.18)'
                    : 'none',
                borderBottom: '3px solid transparent',
                background: hovered === i ? 'transparent' : 'rgba(255,255,255,0.04)',
                WebkitTapHighlightColor: 'transparent',
              }}
            >
              {/* Sliding Red BG — LEFT to RIGHT (original) */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: '#cc0000',
                  transform: hovered === i ? 'translateX(0%)' : 'translateX(-100%)',
                  transition: 'transform 0.45s cubic-bezier(0.77,0,0.175,1)',
                  zIndex: 0,
                }}
              />

              {/* Top red accent line */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '3px',
                  background: hovered === i ? 'rgba(255,255,255,0.5)' : '#cc0000',
                  transition: 'background 0.3s ease',
                  zIndex: 1,
                }}
              />

              {/* Content */}
              <div className="relative z-10 flex flex-col items-center">

                {/* Icon Box */}
                <div
                  className="w-16 h-16 flex items-center justify-center mx-auto mb-5"
                  style={{
                    background: hovered === i ? 'white' : '#cc0000',
                    transition: 'background 0.3s ease',
                    boxShadow: hovered === i
                      ? '0 4px 20px rgba(255,255,255,0.25)'
                      : '0 4px 20px rgba(204,0,0,0.4)',
                  }}
                >
                  <reason.icon
                    size={28}
                    style={{
                      color: hovered === i ? '#cc0000' : 'white',
                      transition: 'color 0.3s ease',
                    }}
                  />
                </div>

                {/* Title */}
                <h3
                  className="font-bold text-sm md:text-base mb-3 uppercase tracking-wide leading-snug"
                  style={{ color: 'white' }}
                >
                  {reason.title}
                </h3>

                {/* Divider */}
                <div
                  className="w-10 h-[2px] mx-auto mb-3"
                  style={{
                    background: hovered === i ? 'rgba(255,255,255,0.7)' : '#cc0000',
                    transition: 'background 0.3s ease',
                  }}
                />

                {/* Description */}
                <p
                  className="text-xs md:text-sm leading-relaxed"
                  style={{
                    color: hovered === i ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.72)',
                    transition: 'color 0.3s ease',
                  }}
                >
                  {reason.desc}
                </p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}