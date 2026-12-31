'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { ArrowUpDown, ChevronDown, ChevronRight, Home, Mail, Menu, Package, Phone, Truck, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const services = [
  { Icon: Package, title: 'Packing & Unpacking', desc: 'High-quality packing materials for safe handling', href: '/services/packing' },
  { Icon: ArrowUpDown, title: 'Loading & Unloading', desc: 'Trained professionals handle with utmost care', href: '/services/loading' },
  { Icon: Truck, title: 'Transportation', desc: 'Timely and secure delivery across all locations', href: '/services/transportation' },
  { Icon: Home, title: 'Household & Office Shifting', desc: 'Both local and long-distance moving efficiently', href: '/services/shifting' },
]

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services', hasDropdown: true },
  { name: 'About', href: '/about' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' },
]

const phoneNumbers = ['8248526556', '9787623468', '9176360162']


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const pathname = usePathname()
  const activeLink = pathname
  const dropdownTimeout = useRef<NodeJS.Timeout | null>(null)
  const headerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!headerRef.current) return
    const setHeightVar = () => {
      const h = headerRef.current?.offsetHeight ?? 96
      document.documentElement.style.setProperty('--navbar-h', `${h}px`)
    }
    setHeightVar()
    const ro = new ResizeObserver(setHeightVar)
    ro.observe(headerRef.current)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    return () => {
      if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current)
    }
  }, [])

  // Close mobile menu on route change
  const [menuPath, setMenuPath] = useState(pathname)
  if (menuPath !== pathname) {
    setMenuPath(pathname)
    setIsOpen(false)
    setMobileServicesOpen(false)
  }

  const handleMouseEnter = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current)
    setDropdownOpen(true)
  }

  const handleMouseLeave = () => {
    dropdownTimeout.current = setTimeout(() => setDropdownOpen(false), 150)
  }

  return (
    <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 w-full">

      {/* Top Bar */}
      <motion.div
        initial={false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-[#1a1a6e] text-white text-xs md:text-sm"
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 sm:gap-3 md:gap-5 overflow-x-auto scrollbar-hide min-w-0">
            {phoneNumbers.map((num) => (
              
              <a  key={num}
                href={`tel:+91${num}`}
                className="flex items-center gap-1 min-h-9 hover:text-[#ff6b6b] transition-colors duration-200 group shrink-0"
              >
                <motion.span
                  whileHover={{ rotate: [0, -15, 15, -10, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  <Phone size={12} className="md:w-[13px] md:h-[13px]" />
                </motion.span>
                <span className="group-hover:underline whitespace-nowrap text-xs md:text-sm">
                  <span className="max-[389px]:hidden">+91 </span>
                  {num.replace(/(\d{5})(\d{5})/, '$1 $2')}
                </span>
              </a>
            ))}
          </div>

          
         <a   href="mailto:palaniappan.sppl@gmail.com"
            className="hidden sm:flex items-center gap-1 min-h-9 hover:text-[#ff6b6b] transition-colors duration-200 group shrink-0"
          >
            <Mail size={13} />
            <span className="group-hover:underline">palaniappan.sppl@gmail.com</span>
          </a>
        </div>
      </motion.div>

      {/* Main Navbar */}
      <motion.nav
        initial={false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`bg-white transition-all duration-300 ${scrolled ? 'shadow-xl' : 'shadow-sm'}`}
      >
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex justify-between items-center">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className="relative w-16 h-16 md:w-[72px] md:h-[72px] lg:w-20 lg:h-20 flex-shrink-0"
            >
              <Image
                src="/images/logo.webp"
                alt="Aaditya Packers and Movers Logo"
                fill
                className="object-contain"
                priority
                sizes="(max-width: 768px) 64px, (max-width: 1024px) 72px, 80px"
              />
            </motion.div>
            <div className="leading-tight">
              <p className="text-[#CC0000] font-extrabold text-base md:text-xl leading-tight tracking-wide">
                AADITYA PACKERS
              </p>
              <p className="text-[#1a1a6e] font-bold text-xs md:text-base leading-tight tracking-wider">
                & MOVERS
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.name}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.07 }}
                className="relative"
                onMouseEnter={link.hasDropdown ? handleMouseEnter : undefined}
                onMouseLeave={link.hasDropdown ? handleMouseLeave : undefined}
              >
                {link.hasDropdown ? (
                  <>
                    <Link
                      href={link.href}
                      onClick={() => setDropdownOpen(false)}
                      className={`relative flex items-center gap-1 px-3 py-1.5 font-semibold text-sm lg:text-base transition-colors duration-200 group ${
                        activeLink.startsWith('/services')
                          ? 'text-[#CC0000]'
                          : 'text-[#1a1a6e] hover:text-[#CC0000]'
                      }`}
                    >
                      {link.name}
                      <motion.span
                        animate={{ rotate: dropdownOpen ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <ChevronDown size={15} />
                      </motion.span>
                      <span
                        className={`absolute bottom-0 left-0 h-[2px] bg-[#CC0000] transition-all duration-300 ${
                          activeLink.startsWith('/services') ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      />
                    </Link>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2, ease: 'easeOut' }}
                          className="absolute top-full left-0 mt-2 w-72 bg-white shadow-xl border border-gray-100 rounded-b-lg z-50 overflow-hidden"
                          onMouseEnter={handleMouseEnter}
                          onMouseLeave={handleMouseLeave}
                        >
                          <div className="h-[3px] w-full bg-[#CC0000]" />
                          <div className="py-1">
                            {services.map((service, idx) => (
                              <motion.div
                                key={service.title}
                                initial={{ opacity: 0, x: -6 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.04 }}
                              >
                                <Link
                                  href={service.href}
                                  onClick={() => setDropdownOpen(false)}
                                  className="flex items-center gap-3 px-4 py-3 text-sm text-[#1a1a6e] font-medium hover:bg-red-50 hover:text-[#CC0000] border-b border-gray-50 transition-colors duration-150 group last:border-0"
                                >
                                  <service.Icon size={18} className="flex-none text-[#CC0000]" aria-hidden="true" />
                                  <span>{service.title}</span>
                                  <ChevronRight
                                    size={13}
                                    className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-[#CC0000]"
                                  />
                                </Link>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className={`relative px-3 py-1.5 font-semibold text-sm lg:text-base transition-colors duration-200 group ${
                      activeLink === link.href
                        ? 'text-[#CC0000]'
                        : 'text-[#1a1a6e] hover:text-[#CC0000]'
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute bottom-0 left-0 h-[2px] bg-[#CC0000] transition-all duration-300 ${
                        activeLink === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                )}
              </motion.div>
            ))}

            <motion.div
              initial={false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Link
                href="/contact#quote-form"
                className="btn btn-red ml-2 !min-h-11 !px-5"
              >
                Get a Quote
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.85 }}
            className="lg:hidden -mr-2.5 grid size-12 place-items-center rounded-lg text-[#1a1a6e]"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={26} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={26} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    {link.hasDropdown ? (
                      <div>
                        <button
                          onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                          className={`w-full flex items-center justify-between py-3 px-2 font-semibold border-b border-gray-100 transition-colors duration-200 ${
                            activeLink.startsWith('/services')
                              ? 'text-[#CC0000]'
                              : 'text-[#1a1a6e]'
                          }`}
                        >
                          <span>{link.name}</span>
                          <motion.span
                            animate={{ rotate: mobileServicesOpen ? 180 : 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            <ChevronDown size={16} />
                          </motion.span>
                        </button>

                        <AnimatePresence>
                          {mobileServicesOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden bg-red-50 rounded-lg mt-1 mb-2"
                            >
                              {services.map((service, idx) => (
                                <motion.div
                                  key={service.title}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: idx * 0.05 }}
                                >
                                  <Link
                                    href={service.href}
                                    onClick={() => {
                                      setIsOpen(false)
                                      setMobileServicesOpen(false)
                                    }}
                                    className="flex items-center gap-3 px-4 py-3 border-b border-red-100 last:border-0 hover:bg-red-100 transition-colors group"
                                  >
                                    <service.Icon size={22} className="flex-none text-[#CC0000]" aria-hidden="true" />
                                    <div>
                                      <p className="font-semibold text-sm text-[#1a1a6e] group-hover:text-[#CC0000] transition-colors">
                                        {service.title}
                                      </p>
                                      <p className="text-xs text-gray-500">{service.desc}</p>
                                    </div>
                                  </Link>
                                </motion.div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center justify-between py-3 px-2 font-semibold border-b border-gray-100 transition-colors duration-200 ${
                          activeLink === link.href
                            ? 'text-[#CC0000]'
                            : 'text-[#1a1a6e] hover:text-[#CC0000]'
                        }`}
                      >
                        <span>{link.name}</span>
                        <ChevronRight size={16} className="opacity-40" />
                      </Link>
                    )}
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 }}
                  className="mt-3"
                >
                  <Link
                    href="/contact#quote-form"
                    onClick={() => setIsOpen(false)}
                    className="btn btn-red w-full"
                  >
                    Get a Quote
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-4 pt-3 border-t border-gray-100 flex flex-col"
                >
                  {phoneNumbers.map((num) => (
                    
                    <a  key={num}
                      href={`tel:+91${num}`}
                      className="flex min-h-11 items-center gap-3 px-2 text-[#1a1a6e] text-base font-semibold hover:text-[#CC0000] transition-colors"
                    >
                      <Phone size={14} />
                      {`+91 ${num.replace(/(\d{5})(\d{5})/, '$1 $2')}`}
                    </a>
                  ))}
                  
                  <a  href="mailto:palaniappan.sppl@gmail.com"
                    className="flex min-h-11 items-center gap-3 px-2 text-[#1a1a6e] text-base font-semibold hover:text-[#CC0000] transition-colors mt-1"
                  >
                    <Mail size={14} />
                    palaniappan.sppl@gmail.com
                  </a>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  )
}