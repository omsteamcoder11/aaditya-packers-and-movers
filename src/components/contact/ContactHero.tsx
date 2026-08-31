"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export default function ContactHero() {
  return (
    <section className="w-full overflow-hidden relative min-h-[420px] flex items-center">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/contact-hero.webp')" }}
      />

      {/* Minimal scrim */}
      <div className="absolute inset-0 bg-black/40" />

      <div className="max-w-6xl mx-auto relative z-10 w-full px-5 py-16 md:py-24 text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <div className="inline-flex items-center gap-2 bg-[#CC0000] text-white text-[11px] font-bold uppercase tracking-[0.2em] px-4 py-2">
            <Phone size={13} />
            Get In Touch
          </div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white uppercase leading-tight"
        >
          Contact <span className="text-[#CC0000]">Us</span>
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center justify-center gap-3 mt-5"
        >
          <div className="h-px w-14 bg-[#CC0000]" />
          <div className="w-2.5 h-2.5 bg-[#CC0000] rotate-45" />
          <div className="h-px w-14 bg-[#CC0000]" />
        </motion.div>

      </div>
    </section>
  );
}