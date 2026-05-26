'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { BadgeCheck, FileText, Users, Building2, Clock, Star } from 'lucide-react'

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

const stats = [
  { icon: Star, num: '15+', label: 'Years Experience' },
  { icon: Users, num: '1000+', label: 'Happy Customers' },
  { icon: Building2, num: '4', label: 'Branch Offices' },
  { icon: Clock, num: '24x7', label: 'Always Open' },
]

const trustPoints = [
  'Safe & Secure Transportation',
  'Experienced & Professional Team',
  'On Time Delivery Guaranteed',
  'Customer Satisfaction is Our Priority',
]

export default function AboutSection() {
  const { ref, inView } = useInView()

  return (
    <section className="w-full bg-white py-20 md:py-28 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div
          className="text-center mb-16"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.7s ease',
          }}
        >
          <span className="inline-block bg-[#CC0000] text-white text-xs font-bold px-5 py-2 uppercase tracking-widest mb-5">
            Who We Are
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold text-[#1a237e] uppercase mb-5">
            About <span className="text-[#CC0000]">Us</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-[2px] w-16 bg-[#CC0000]" />
            <div className="w-3 h-3 bg-[#CC0000]" />
            <div className="h-[2px] w-16 bg-[#CC0000]" />
          </div>
        </div>

        {/* Main Content */}
        <div ref={ref} className="flex flex-col md:flex-row gap-16 md:gap-20 items-center">

          {/* Left — Photo */}
          <div
            className="w-full md:w-2/5 flex justify-center"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateX(0)' : 'translateX(-50px)',
              transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            }}
          >
            <div className="relative">

              {/* Red corner top-left */}
              <div className="absolute -top-4 -left-4 w-20 h-20 border-t-4 border-l-4 border-[#CC0000] z-10" />
              {/* Navy corner bottom-right */}
              <div className="absolute -bottom-4 -right-4 w-20 h-20 border-b-4 border-r-4 border-[#1a237e] z-10" />

              {/* Photo */}
              <div className="relative w-72 h-[360px] md:w-80 md:h-[420px] overflow-hidden">
                <Image
                  src="/images/client.webp"
                  alt="Mr. Vignesh - Proprietor"
                  fill
                  className="object-cover object-top"
                />
              </div>

              {/* Name Badge */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-[#1a237e] text-white px-8 py-4 text-center shadow-xl w-64 z-20">
                <p className="font-extrabold text-sm uppercase tracking-widest">Mr. Vignesh</p>
                <p className="text-[#CC0000] text-xs font-bold uppercase tracking-widest mt-1">
                  Proprietor — ITI, LLB
                </p>
              </div>

            </div>
          </div>

          {/* Right — Content */}
          <div
            className="w-full md:w-3/5 mt-12 md:mt-0 flex flex-col gap-8"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateX(0)' : 'translateX(50px)',
              transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.15s',
            }}
          >

            {/* Company Name */}
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-[#1a237e] uppercase mb-2">
                Aaditya Packers & Movers
              </h3>
              <p className="text-[#CC0000] text-xs font-bold uppercase tracking-widest mb-5">
                Moving Towards The Future
              </p>
              <p className="text-gray-600 text-sm md:text-base leading-[1.9]">
                Aaditya Packers & Movers is a trusted relocation company with over 15 years
                of experience, serving Tamilnadu, Kerala, Karnataka, and Andhra Pradesh.
                We provide safe, reliable, and timely moving services for households,
                offices, and businesses of all sizes.
              </p>
            </div>

            {/* Regd & GST */}
            <div className="flex flex-wrap gap-4">
              {[
                { icon: BadgeCheck, label: 'Regd No', value: '77/2006' },
                { icon: FileText, label: 'GST IN', value: '33AWTPV9402A1ZD' },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 border border-gray-200 px-5 py-3 hover:border-[#CC0000] hover:shadow-sm transition-all duration-300"
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'translateY(0)' : 'translateY(20px)',
                    transition: `all 0.5s ease ${0.3 + i * 0.1}s`,
                  }}
                >
                  <item.icon size={20} className="text-[#CC0000] flex-shrink-0" />
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest">{item.label}</p>
                    <p className="text-[#1a237e] font-bold text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="border border-gray-100 p-5 text-center group hover:border-[#CC0000] hover:shadow-md transition-all duration-300"
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'translateY(0)' : 'translateY(25px)',
                    transition: `all 0.5s ease ${0.35 + i * 0.1}s`,
                  }}
                >
                  <stat.icon
                    size={22}
                    className="text-[#CC0000] mx-auto mb-3 group-hover:scale-110 transition-transform duration-300"
                  />
                  <p className="text-[#1a237e] font-extrabold text-2xl">{stat.num}</p>
                  <p className="text-gray-400 text-[10px] uppercase tracking-widest mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Trust Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {trustPoints.map((item, i) => (
                <div
                  key={item}
                  className="flex items-center gap-3 group"
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'translateX(0)' : 'translateX(-20px)',
                    transition: `all 0.5s ease ${0.55 + i * 0.1}s`,
                  }}
                >
                  <span className="w-6 h-6 bg-[#CC0000] rounded-full flex items-center justify-center text-white text-[10px] flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    ✔
                  </span>
                  <span className="text-gray-700 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
