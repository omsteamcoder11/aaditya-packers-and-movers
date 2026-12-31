'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin, Clock, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'About', href: '/about' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' },
]

const services = [
  { name: 'Packing & Unpacking', href: '/services/packing' },
  { name: 'Loading & Unloading', href: '/services/loading' },
  { name: 'Transportation', href: '/services/transportation' },
  { name: 'Household & Office Shifting', href: '/services/shifting' },
]

const phones = ['+91 82485 26556', '+91 97876 23468', '+91 91763 60162']

function FbIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function IgIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function YtIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
    </svg>
  )
}

// Add the real profile URL to show an icon; icons without a URL stay hidden.
const socialLinks = [
  { Icon: FbIcon, href: '', label: 'Facebook' },
  { Icon: IgIcon, href: '', label: 'Instagram' },
  { Icon: YtIcon, href: '', label: 'YouTube' },
].filter((s) => s.href)

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
}

const colVariants = {
  hidden: { y: 16 },
  visible: {
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
}

const itemVariants = {
  hidden: {},
  visible: {},
}

export default function Footer() {
  return (
    <footer className="w-full">

      {/* Top Red Accent Bar */}
      <div className="bg-[#cc0000] h-1 w-full" />

      {/* Main Footer */}
      <div className="bg-[#1a1a6e] text-white">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="max-w-7xl mx-auto px-4 py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
        >

          {/* Col 1 — Brand */}
          <motion.div variants={colVariants} className="sm:col-span-2 lg:col-span-1">

            <Link href="/" className="flex items-center gap-3 mb-5 group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
                className="relative w-20 h-20 flex-shrink-0"
              >
                <Image
                  src="/images/logo.webp"
                  alt="Aaditya Packers and Movers Logo"
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </motion.div>
              <div>
                <p className="text-white font-extrabold text-base leading-tight tracking-wide group-hover:text-[#ff6b6b] transition-colors duration-200">
                  AADITYA PACKERS
                </p>
                <p className="text-[#ff6b6b] font-bold text-sm leading-tight tracking-wider">
                  {'& MOVERS'}
                </p>
              </div>
            </Link>

            <p className="text-white/90 text-base leading-relaxed">
              {'Trusted packers and movers serving Tamil Nadu, Kerala, Karnataka & Andhra Pradesh. We make moving easy, safe, and on time.'}
            </p>

            {/* Social Icons */}
            <div className="flex gap-3 empty:hidden">
              {socialLinks.map(({ Icon, href, label }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.15, backgroundColor: '#cc0000' }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="w-9 h-9 flex items-center justify-center text-white rounded-sm"
                  style={{ background: 'rgba(255,255,255,0.1)' }}
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Col 2 — Quick Links */}
          <motion.div variants={colVariants}>
            <h4 className="text-white font-extrabold text-lg mb-3">
              Quick Links
            </h4>
            <motion.ul
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-0"
            >
              {navLinks.map((link) => (
                <motion.li key={link.name} variants={itemVariants}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 min-h-11 lg:min-h-8 text-white/90 text-base hover:text-[#ff6b6b] transition-colors duration-200 group"
                  >
                    <ChevronRight
                      size={14}
                      className="text-[#ff6b6b] group-hover:translate-x-1 transition-transform duration-200"
                    />
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Col 3 — Services */}
          <motion.div variants={colVariants}>
            <h4 className="text-white font-extrabold text-lg mb-3">
              Our Services
            </h4>
            <motion.ul
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-0"
            >
              {services.map((s) => (
                <motion.li key={s.name} variants={itemVariants}>
                  <Link
                    href={s.href}
                    className="flex items-center gap-2 min-h-11 lg:min-h-8 text-white/90 text-base hover:text-[#ff6b6b] transition-colors duration-200 group"
                  >
                    <ChevronRight
                      size={14}
                      className="text-[#ff6b6b] group-hover:translate-x-1 transition-transform duration-200"
                    />
                    {s.name}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Col 4 — Contact */}
          <motion.div variants={colVariants}>
            <h4 className="text-white font-extrabold text-lg mb-3">
              Contact Us
            </h4>

            <motion.div
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
              className="flex gap-3 mb-2"
            >
              <MapPin size={16} className="text-[#ff6b6b] mt-0.5 shrink-0" />
              <p className="text-white/90 text-base leading-relaxed">
                No: 7/499, 10th Cross Street, 7th Block, Mogappair West, Chennai&nbsp;-&nbsp;600037.
              </p>
            </motion.div>

            <div className="space-y-0">
              {phones.map((num) => (
                <motion.a
                  key={num}
                  href={`tel:${num.replace(/\s/g, '')}`}
                  whileHover={{ x: 4, color: '#ff6b6b' }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-3 min-h-11 lg:min-h-8 text-white/90 text-base transition-colors duration-200"
                >
                  <Phone size={16} className="text-[#ff6b6b] shrink-0" />
                  {num}
                </motion.a>
              ))}
            </div>

            <motion.a
              href="mailto:palaniappan.sppl@gmail.com"
              whileHover={{ x: 4, color: '#ff6b6b' }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3 min-h-11 lg:min-h-8 text-white/90 text-base transition-colors duration-200 break-all"
            >
              <Mail size={16} className="text-[#ff6b6b] shrink-0" />
              palaniappan.sppl@gmail.com
            </motion.a>
          </motion.div>

        </motion.div>
      </div>

      {/* Red Divider */}
      <div className="bg-[#cc0000] h-[3px] w-full" />

      {/* Bottom Bar */}
      <div className="bg-[#111155]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-white/90 text-center sm:text-left">
          <motion.p
            initial={false}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {`© ${new Date().getFullYear()} `}
            <span className="text-white font-semibold">{'Aaditya Packers & Movers'}</span>
            {'. All Rights Reserved.'}
          </motion.p>

          <motion.div
            initial={false}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="tag whitespace-nowrap"
          >
            <Clock size={15} aria-hidden="true" />
            {'Open 24 x 7'}
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 pb-4 text-center text-sm text-white/90">
          <motion.p
            initial={false}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {'Developed by '}
            
            <a  href="https://orangemegasoftware.com"
              target="_blank"
              rel="noopener noreferrer"
              title="orangemegasoftware.com"
              className="inline-block py-2 font-bold text-white underline underline-offset-4 hover:text-[#ff6b6b] transition-colors duration-200"
            >
              OMS
            </a>
          </motion.p>
        </div>
      </div>

    </footer>
  )
}