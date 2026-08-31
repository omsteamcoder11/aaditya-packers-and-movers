'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, CheckCircle2, Package, Truck, Home, ArrowUpDown } from 'lucide-react'

const features = [
  'Premium bubble wrap & foam padding for fragile items',
  'Waterproof packaging for electronics & valuables',
  'Labelled boxes for easy identification',
  'Systematic unpacking at your new location',
  'Debris & materials disposed after unpacking',
  'Dedicated packing team for every move',
]

const otherServices = [
  { icon: <ArrowUpDown size={18} />, title: 'Loading & Unloading', href: '/services/loading' },
  { icon: <Truck size={18} />, title: 'Transportation', href: '/services/transportation' },
  { icon: <Home size={18} />, title: 'Household & Office Shifting', href: '/services/shifting' },
]

const phoneNumbers = ['8248526556', '9787623468', '9176360162']

export default function PackingContent() {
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
                  src="/images/packing1.webp"
                  alt="Packing Service"
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="relative h-[220px] md:h-[280px] overflow-hidden shadow-lg">
                <Image
                  src="/images/packing3.webp"
                  alt="Unpacking Service"
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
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
                Packing & Unpacking <span className="text-[#cc0000]">Service</span>
              </h2>
              <p className="text-gray-600 text-base leading-relaxed mb-3">
                At Aaditya Packers & Movers, we understand that your belongings are precious.
                Our professional packing team uses only the highest quality materials to
                ensure everything reaches your new home safe and intact.
              </p>
              <p className="text-gray-600 text-base leading-relaxed">
                We use air bubble sheets for fragile items, cargo sheets for large furniture,
                and waterproof carton boxes for everything else. Every packed item is wrapped
                again with lamination to protect from moisture and damage during transit.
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
                <p className="text-white font-extrabold text-xl">Ready for a Stress-Free Move?</p>
                <p className="text-white/70 text-sm mt-1">Get a free quote from our packing experts today.</p>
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
                  <Package size={18} />
                  Our Services
                </p>
              </div>
              <div className="p-2">
                <div className="flex items-center justify-between px-4 py-3 bg-[#cc0000] mb-1">
                  <span className="text-white font-bold text-sm">Packing & Unpacking</span>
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
                {phoneNumbers.map((num, i) => (
                  
                 <a   key={i}
                    href={`tel:+91${num}`}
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
                src="/images/packing2.webp"
                alt="Quality Packing"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a6e]/80 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-white font-extrabold text-lg">100% Safe</p>
                <p className="text-white/80 text-xs">Guaranteed Delivery</p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}