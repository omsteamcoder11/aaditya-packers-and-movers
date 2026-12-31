"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Star } from "lucide-react";

const branches = [
  {
    id: 1,
    tag: "Headquarters",
    name: "Star Packers & Movers",
    area: "Vanagaram",
    address: "No:42/B, Dhuraisamy Naidu Street, Rajiv Nagar, Vanagaram, Chennai - 600077.",
    phones: ["85319 91999"],
    hours: "Open 24x7",
    isHQ: true,
  },
  {
    id: 2,
    tag: "Branch Office",
    name: "Moving Stars Packers & Movers",
    area: "Arumbakkam",
    address: "No:14 & 15, Nethaji Shopping Complex, Anna Nagar 3rd Main Road, NSK Nagar, Arumbakkam, Chennai - 600106.",
    phones: ["85319 91999"],
    hours: "Open 24x7",
    isHQ: false,
  },
  {
    id: 3,
    tag: "Branch Office",
    name: "Star Packers & Movers",
    area: "Pallavaram",
    address: "No:15/12, Ayyapankovil Street, Pallavaram, Chennai - 600043.",
    phones: ["85310 91999"],
    hours: "Open 24x7",
    isHQ: false,
  },
  {
    id: 4,
    tag: "Branch Office",
    name: "Star Packers & Movers",
    area: "Koyambedu",
    address: "No:26/16, Opp to Vijaykanth Ofc, Sivan Koil Street, Koyambedu, Chennai - 600107.",
    phones: ["95000 36812"],
    hours: "Open 24x7",
    isHQ: false,
  },
];

export default function BranchesGrid() {
  return (
    <section className="w-full bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-block bg-[#CC0000] text-white text-[11px] font-bold uppercase tracking-[0.2em] px-4 py-2 mb-5">
            Find Us
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a237e] uppercase mb-4">
            Visit Our <span className="text-[#CC0000]">Offices</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-14 bg-gradient-to-r from-transparent to-[#CC0000]" />
            <div className="w-2.5 h-2.5 bg-[#CC0000] rotate-45" />
            <div className="h-px w-14 bg-gradient-to-l from-transparent to-[#CC0000]" />
          </div>
          <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Walk into any of our branch offices across Chennai — our team is always ready to assist you.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {branches.map((branch, index) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`relative overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 ${
                branch.isHQ ? "bg-[#1a237e]" : "bg-white"
              }`}
            >
              {/* Top accent bar animates in */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="h-[3px] bg-[#CC0000] origin-left"
              />

              <div className="p-6">

                {/* Tag + Stars row */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[10px] font-bold uppercase tracking-[0.18em] px-2.5 py-1 ${
                    branch.isHQ ? "bg-[#CC0000] text-white" : "bg-[#1a237e] text-white"
                  }`}>
                    {branch.tag}
                  </span>
                  {branch.isHQ && (
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                  )}
                </div>

                {/* Name + Area */}
                <h3 className={`text-lg font-extrabold uppercase leading-tight mb-0.5 ${
                  branch.isHQ ? "text-white" : "text-[#1a237e]"
                }`}>
                  {branch.name}
                </h3>
                <p className="text-[#CC0000] text-sm font-bold mb-4">
                  {branch.area}, Chennai
                </p>

                {/* Divider */}
                <div className="w-10 h-[2px] bg-[#CC0000]/40 mb-4" />

                {/* Address */}
                <div className="flex items-start gap-2.5 mb-3">
                  <MapPin size={14} className="text-[#CC0000] mt-0.5 shrink-0" />
                  <p className={`text-xs leading-relaxed ${
                    branch.isHQ ? "text-white/70" : "text-gray-500"
                  }`}>
                    {branch.address}
                  </p>
                </div>

                {/* Phone */}
                {branch.phones.map((phone) => (
                  <div key={phone} className="flex items-center gap-2.5 mb-3">
                    <Phone size={14} className="text-[#CC0000] shrink-0" />
                    
                    <a  href={`tel:+91${phone.replace(/\s/g, "")}`}
                      className={`text-xs font-bold tracking-wide transition-colors hover:text-[#CC0000] ${
                        branch.isHQ ? "text-white/80" : "text-gray-700"
                      }`}
                    >
                      +91 {phone}
                    </a>
                  </div>
                ))}

                {/* Hours */}
                <div className="flex items-center gap-2.5 mb-5">
                  <Clock size={14} className="text-[#CC0000] shrink-0" />
                  <span className={`text-xs font-bold uppercase tracking-widest ${
                    branch.isHQ ? "text-white/70" : "text-gray-500"
                  }`}>
                    {branch.hours}
                  </span>
                </div>

                {/* CTA */}
                <motion.a
                  href={`tel:+91${branch.phones[0].replace(/\s/g, "")}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full flex items-center justify-center gap-2 bg-[#CC0000] hover:bg-[#aa0000] text-white font-bold uppercase tracking-[0.15em] text-xs py-3 transition-colors duration-200"
                >
                  <Phone size={13} />
                  Call This Branch
                </motion.a>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 bg-[#1a237e] p-8 md:p-10 text-center relative overflow-hidden"
        >
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative z-10">
            <h3 className="text-xl md:text-2xl font-extrabold text-white uppercase mb-2">
              Not Sure Which Branch to Visit?
            </h3>
            <p className="text-white/50 text-sm mb-7 max-w-sm mx-auto">
              Call our main line and we&apos;ll direct you to the nearest branch.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {["8248526556", "9787623468", "9176360162"].map((num) => (
                <motion.a
                  key={num}
                  href={`tel:+91${num.replace(/\s/g, "")}`}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center justify-center gap-2 bg-[#CC0000] hover:bg-[#aa0000] text-white font-bold uppercase tracking-widest text-xs py-3 px-7 transition-colors"
                >
                  <Phone size={13} />
                  +91 {num}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}