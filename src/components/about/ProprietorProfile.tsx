"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Phone, Mail, Award, Users, Building, Clock } from "lucide-react";

export default function ProprietorProfile() {
  return (
    <section className="w-full bg-gray-50 py-12 md:py-20 px-4 relative overflow-hidden">

      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#1a237e]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#CC0000]/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-14"
        >
          <div className="inline-block bg-[#CC0000] text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 mb-4">
            Leadership
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-[#1a237e] uppercase leading-tight">
            Meet Our <span className="text-[#CC0000]">Proprietor</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-[1px] w-10 md:w-14 bg-gray-300" />
            <div className="w-2 h-2 bg-[#CC0000] rounded-full" />
            <div className="h-[1px] w-10 md:w-14 bg-gray-300" />
          </div>
        </motion.div>

        {/* Profile Card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 items-center">

          {/* Left — Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative flex flex-col items-center"
          >
            {/* Image Container */}
            <div className="relative w-56 md:w-72 mx-auto">

              {/* Decorative circle behind image */}
              <div className="absolute inset-0 bg-[#1a237e]/10 rounded-full scale-110 blur-2xl" />

              {/* Red accent card behind */}
              <div className="absolute -bottom-3 -right-3 w-full h-full bg-[#CC0000]/10 rounded-sm" />
              <div className="absolute -bottom-1.5 -right-1.5 w-full h-full border border-[#CC0000]/30 rounded-sm" />

              {/* Image */}
              <div className="relative w-56 h-64 md:w-72 md:h-80 overflow-hidden rounded-sm shadow-lg">
                <Image
                  src="/images/client.webp"
                  alt="Mr. Vignesh — Proprietor"
                  fill
                  sizes="(max-width: 768px) 224px, 288px"
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>

            {/* Name Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-5 text-center"
            >
              <p className="font-bold text-lg md:text-xl text-[#1a237e] uppercase tracking-wide">
                Mr. Vignesh
              </p>
              <p className="text-gray-400 text-xs tracking-widest mt-1">
                ITI, LLB — Founder & Proprietor
              </p>
              {/* Small red underline */}
              <div className="w-10 h-[2px] bg-[#CC0000] mx-auto mt-2" />
            </motion.div>

          </motion.div>

          {/* Right — Details */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-5 md:gap-6"
          >

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#1a237e]/5 border border-[#1a237e]/10 px-3 py-1 w-fit rounded-sm">
              <Award size={13} className="text-[#CC0000]" />
              <span className="text-[#1a237e] text-xs font-semibold uppercase tracking-widest">
                Founder & Proprietor
              </span>
            </div>

            {/* Name */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#1a237e] uppercase leading-tight">
                Mr. <span className="text-[#CC0000]">Vignesh</span>
              </h3>
              <p className="text-gray-400 text-xs uppercase tracking-widest mt-1">
                ITI, LLB — Aaditya Packers & Movers
              </p>
            </div>

            {/* Description */}
            <p className="text-gray-500 text-sm md:text-base leading-relaxed">
              With over{" "}
              <span className="text-[#CC0000] font-semibold">15+ years</span> of
              experience, Mr. Vignesh founded{" "}
              <span className="text-[#1a237e] font-semibold">
                Aaditya Packers & Movers
              </span>{" "}
              with a vision to provide reliable, affordable, and professional
              moving services across South India — serving{" "}
              <span className="text-[#CC0000] font-semibold">
                5000+ happy customers
              </span>{" "}
              across Tamil Nadu, Kerala, Karnataka & Andhra Pradesh.
            </p>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Experience", value: "15+ Years", icon: Clock },
                { label: "Qualification", value: "ITI, LLB", icon: Award },
                { label: "Customers", value: "5000+", icon: Users },
                { label: "Branches", value: "4 Offices", icon: Building },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-white border border-gray-100 shadow-sm p-3 md:p-4 rounded-sm hover:border-[#CC0000]/30 transition-colors duration-300"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <item.icon size={12} className="text-[#CC0000]" />
                    <p className="text-gray-400 text-xs uppercase tracking-widest">
                      {item.label}
                    </p>
                  </div>
                  <p className="text-[#1a237e] font-bold text-base md:text-lg">
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Quote */}
            <div className="bg-white border-l-4 border-[#CC0000] pl-4 py-3 pr-4 shadow-sm rounded-sm">
              <p className="text-[#1a237e] text-sm md:text-base italic font-medium leading-relaxed">
                "We don't just move your belongings — we move your life with care."
              </p>
              <span className="text-gray-400 text-xs mt-1 block">
                — Mr. Vignesh, Proprietor
              </span>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-2.5 pt-2 border-t border-gray-100">
              
              <a  href="tel:+918531991999"
                className="flex items-center gap-3 text-gray-500 hover:text-[#CC0000] transition-colors text-sm"
              >
                <div className="w-7 h-7 bg-[#CC0000]/10 flex items-center justify-center rounded-sm shrink-0">
                  <Phone size={13} className="text-[#CC0000]" />
                </div>
                <span>+91 8248526556 | +91 9787623468 | +91 9176360162</span>
              </a>
              
             <a  href="mailto:palaniappan.sppl@gmail.com"
                className="flex items-center gap-3 text-gray-500 hover:text-[#CC0000] transition-colors text-sm"
              >
                <div className="w-7 h-7 bg-[#CC0000]/10 flex items-center justify-center rounded-sm shrink-0">
                  <Mail size={13} className="text-[#CC0000]" />
                </div>
                <span>palaniappan.sppl@gmail.com</span>
              </a>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}