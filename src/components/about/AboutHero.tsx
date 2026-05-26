"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="w-full overflow-hidden relative min-h-[500px] md:min-h-[580px] flex items-center py-24 md:py-36 px-4">

      {/* Background Image */}
      <Image
        src="/images/about-hero.webp"
        alt="About Hero Background"
        fill
        priority
        className="object-cover object-center"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/45 z-[1]" />

      <div className="max-w-4xl mx-auto text-center relative z-[3] w-full">

        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-5"
        >
          <div className="inline-block bg-[#CC0000] text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5">
            Who We Are
          </div>
        </motion.div>

        {/* Main Heading — all white, no heavy red */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl md:text-5xl font-bold uppercase leading-tight mb-4 text-white"
          style={{ textShadow: "1px 1px 8px rgba(0,0,0,0.8)" }}
        >
          About Aaditya Packers & Movers
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-white/90 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed font-normal mt-4"
          style={{ textShadow: "1px 1px 4px rgba(0,0,0,0.8)" }}
        >
          Trusted packers and movers serving Tamil Nadu, Kerala, Karnataka &
          Andhra Pradesh. We make moving easy, safe, and stress-free since 2006.
        </motion.p>

        {/* Bottom Tags */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-2 md:gap-3 mt-8"
        >
          {[
            "Registered Since 2006",
            "GST Certified",
            "Open 24x7",
            "4 Branch Offices",
          ].map((tag, index) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
              className="bg-white/10 border border-white/40 backdrop-blur-sm text-white text-xs md:text-sm font-medium px-4 py-1.5"
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
