"use client";

import { motion } from "framer-motion";
import { Camera, CheckCircle2, Award, Building2, Clock } from "lucide-react";

export default function GalleryHero() {
  const stats = [
    { value: "5000+", label: "Happy Customers", icon: CheckCircle2 },
    { value: "15+", label: "Years Experience", icon: Award },
    { value: "4", label: "Branch Offices", icon: Building2 },
    { value: "24x7", label: "Always Available", icon: Clock },
  ];

  return (
    <section className="w-full min-h-[600px] lg:min-h-[700px] flex items-center relative overflow-hidden bg-zinc-950 py-16 lg:py-24">
      
      {/* Background Showcase Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/gallery-hero.webp')" }}
      />

      {/* Asymmetric Gradient Mask: Protects text readability without washing out the entire image */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 md:via-black/60 to-black/20 lg:to-transparent z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 z-[1]" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl text-left">
          
          {/* Elegant Top Badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex mb-6"
          >
            <div className="inline-flex items-center gap-2 bg-white/[0.06] border border-white/10 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full shadow-inner">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CC0000] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CC0000]"></span>
              </span>
              <Camera size={13} className="text-white/80" />
              Our Portfolio
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6 uppercase"
          >
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff3333] to-[#CC0000]">
              Gallery
            </span>
          </motion.h1>

          {/* Clean Accent Rule */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-[3px] w-20 bg-gradient-to-r from-[#CC0000] to-transparent mb-6 origin-left rounded-full"
          />

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-zinc-300 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed font-light"
          >
            A visual glimpse into our{" "}
            <span className="text-white font-medium underline decoration-[#CC0000] decoration-2 underline-offset-4">
              professional moving services
            </span>
            . Every frame captures our standard of care, absolute precision, and moving excellence.
          </motion.p>

          {/* Bottom Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.08 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="group relative bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-white/10 p-4 rounded-xl backdrop-blur-sm transition-colors duration-300"
                >
                  <div className="flex items-center gap-2 mb-1.5 text-[#ff4d4d] opacity-80 group-hover:opacity-100 transition-opacity">
                    <Icon size={16} strokeWidth={2.5} />
                  </div>
                  <p className="text-white font-bold text-xl sm:text-2xl md:text-3xl tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-zinc-500 text-[10px] sm:text-xs uppercase tracking-widest font-medium mt-0.5 group-hover:text-zinc-400 transition-colors">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}