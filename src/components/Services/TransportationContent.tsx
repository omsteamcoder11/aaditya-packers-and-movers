'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, CheckCircle2, Package, Truck, Home, ArrowUpDown } from 'lucide-react'

const features = [
  'Well-maintained fleet of vehicles for all load sizes',
  'Timely and secure delivery across all locations',
  'GPS-tracked vehicles for real-time monitoring',
  'Covers Tamilnadu, Kerala, Karnataka & Andhra Pradesh',
  'Both local and long-distance transportation available',
  'Experienced drivers with knowledge of all routes',
]

const otherServices = [
  { icon: <Package size={18} />, title: 'Packing & Unpacking', href: '/services/packing' },
  { icon: <ArrowUpDown size={18} />, title: 'Loading & Unloading', href: '/services/loading' },
  { icon: <Home size={18} />, title: 'Household & Office Shifting', href: '/services/shifting' },
]

/* =========================================================
   STATIC BLUR PLACEHOLDER
   Same shimmer pattern used elsewhere on the site — gives
   every image a soft gradient to fade in from instead of an
   empty box popping in once the file finishes downloading.
   ========================================================= */

const shimmer = (w: number, h: number) => `
<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g">
      <stop stop-color="#f3f4f6" offset="20%" />
      <stop stop-color="#ffffff" offset="50%" />
      <stop stop-color="#f3f4f6" offset="70%" />
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="#f3f4f6" />
  <rect width="${w}" height="${h}" fill="url(#g)" />
</svg>`

const toBase64 = (str: string) =>
  typeof window === 'undefined'
    ? Buffer.from(str).toString('base64')
    : window.btoa(str)

const blurDataURL = `data:image/svg+xml;base64,${toBase64(shimmer(600, 400))}`

export default function TransportationContent() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-10 items-start">

          {/* Left - Main Content */}
          <div className="lg:col-span-2 flex flex-col gap-8">

            {/* Image Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="relative h-[220px] md:h-[280px] overflow-hidden shadow-lg">
                <Image
                  src="/images/transport.webp"
                  alt="Transportation Service"
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  // This is the first image in the page's main content block,
                  // so it's a likely LCP candidate — preload it instead of
                  // waiting on lazy-load + intersection to kick in.
                  priority
                  quality={75}
                  placeholder="blur"
                  blurDataURL={blurDataURL}
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="relative h-[220px] md:h-[280px] overflow-hidden shadow-lg">
                <Image
                  src="/images/transport2.webp"
                  alt="Transportation Service"
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  quality={75}
                  placeholder="blur"
                  blurDataURL={blurDataURL}
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>

            {/* Title & Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a1a6e] mb-4">
                Transportation <span className="text-[#cc0000]">Service</span>
              </h2>
              <p className="text-gray-600 text-base leading-relaxed mb-3">
                At Aaditya Packers & Movers, we operate a well-maintained fleet of
                vehicles to ensure your goods are transported safely and on time
                across Tamilnadu, Kerala, Karnataka and Andhra Pradesh.
              </p>
              <p className="text-gray-600 text-base leading-relaxed">
                Whether it is a local move or a long-distance relocation, our
                experienced drivers and logistics team ensure your belongings
                arrive at the destination in perfect condition and on schedule.
              </p>
            </motion.div>

            {/* Features Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid sm:grid-cols-2 gap-3"
            >
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="flex items-start gap-3 bg-white p-4 border border-gray-100 hover:border-[#cc0000]/30 hover:shadow-md transition-all duration-300 group"
                >
                  <CheckCircle2 size={20} className="text-[#cc0000] mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                  <p className="text-gray-700 text-sm font-medium">{feature}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-[#1a1a6e] p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl"
            >
              <div>
                <p className="text-white font-extrabold text-xl">Need Reliable Transportation?</p>
                <p className="text-white/70 text-sm mt-1">Get a free quote from our team today.</p>
              </div>
              <Link
                href="/contact#quote-form"
                className="flex items-center gap-2 bg-[#cc0000] hover:bg-[#aa0000] text-white font-bold px-6 py-3 transition-all duration-300 hover:scale-105 shadow-lg whitespace-nowrap"
              >
                Get Free Quote
                <ChevronRight size={18} />
              </Link>
            </motion.div>

          </div>

          {/* Right - Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >

            {/* Our Services Sidebar */}
            <div className="bg-white overflow-hidden shadow-lg border border-gray-100">
              <div className="bg-[#1a1a6e] px-5 py-4">
                <p className="text-white font-extrabold text-lg flex items-center gap-2">
                  <Truck size={18} />
                  Our Services
                </p>
              </div>
              <div className="p-2">
                <div className="flex items-center justify-between px-4 py-3 bg-[#cc0000] mb-1">
                  <span className="text-white font-bold text-sm">Transportation</span>
                  <ChevronRight size={16} className="text-white" />
                </div>
                {otherServices.map((service, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <Link
                      href={service.href}
                      className="flex items-center justify-between px-4 py-3 hover:bg-red-50 hover:text-[#cc0000] text-[#1a1a6e] font-semibold text-sm transition-all duration-200 group mb-1"
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-[#cc0000]">{service.icon}</span>
                        {service.title}
                      </span>
                      <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity text-[#cc0000]" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Contact Info Card */}
            <div className="bg-[#cc0000] p-6 shadow-xl text-white">
              <p className="font-extrabold text-xl mb-1">Need Help?</p>
              <p className="text-white/80 text-sm mb-4">Call us anytime — we are available 24x7</p>
              <div className="flex flex-col gap-2">
                {['8248526556', '9787623468', '9176360162'].map((num, i) => (
                  
                 <a   key={i}
                    href={`tel:+91${num.replace(/\s/g, '')}`}
                    className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2.5 font-bold text-sm transition-all duration-200"
                  >
                    📞 +91 {num}
                  </a>
                ))}
              </div>
            </div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[200px] overflow-hidden shadow-lg"
            >
              <Image
                src="/images/transport3.webp"
                alt="Transportation Service"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                quality={75}
                placeholder="blur"
                blurDataURL={blurDataURL}
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a6e]/80 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-white font-extrabold text-lg">Pan South India</p>
                <p className="text-white/80 text-xs">All Locations Covered</p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}