"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, Phone } from "lucide-react";

export default function ContactMap() {
  return (
    <section className="w-full bg-white py-12 md:py-20 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-14"
        >
          <div className="inline-block bg-[#CC0000] text-white text-xs md:text-sm font-bold uppercase tracking-widest px-5 py-2 mb-4 md:mb-6">
            Find Us
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1a237e] uppercase">
            Our <span className="text-[#CC0000]">Location</span>
          </h2>
          <div className="flex items-center justify-center gap-3 my-4 md:my-6">
            <div className="h-[2px] w-12 md:w-16 bg-[#CC0000]" />
            <div className="w-3 h-3 bg-[#CC0000]" />
            <div className="h-[2px] w-12 md:w-16 bg-[#CC0000]" />
          </div>
          <p className="text-gray-500 text-sm md:text-lg max-w-2xl mx-auto">
            Visit us at our main office — we welcome client visits{" "}
            <span className="text-[#CC0000] font-bold">24x7</span>!
          </p>
        </motion.div>

        {/* Map + Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">

          {/* Map Embed — Takes 2/3 width on desktop */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 border-2 border-[#1a237e]/10 overflow-hidden"
          >
            {/* Red Top Bar */}
            <div className="h-1 bg-[#CC0000] w-full" />
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.0!2d80.1728!3d13.0878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMogappair+West+Chennai!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="400"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Star Packers & Movers Location"
            />
          </motion.div>

          {/* Info Cards — Takes 1/3 width on desktop */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-4"
          >

            {/* Address Card */}
            <div className="border-2 border-[#1a237e]/10 overflow-hidden group hover:border-[#CC0000] transition-colors duration-300">
              <div className="h-1 bg-[#CC0000]" />
              <div className="p-5 md:p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-[#1a237e] flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-white" />
                  </div>
                  <h3 className="text-[#1a237e] font-extrabold uppercase text-sm tracking-widest">
                    Main Office
                  </h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  No: 7/499, 10th Cross Street,<br />
                  7th Block, Mogappair West,<br />
                  Chennai - 600037.
                </p>
              </div>
            </div>

            {/* Phone Card */}
            <div className="border-2 border-[#1a237e]/10 overflow-hidden group hover:border-[#CC0000] transition-colors duration-300">
              <div className="h-1 bg-[#CC0000]" />
              <div className="p-5 md:p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-[#CC0000] flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-white" />
                  </div>
                  <h3 className="text-[#1a237e] font-extrabold uppercase text-sm tracking-widest">
                    Call Us
                  </h3>
                </div>
                <div className="flex flex-col gap-2">
                  {["+91 8248526556", "+91 9787623468", "+91 9176360162"].map((num) => (
                    
                   <a   key={num}
                      href={`tel:${num.replace(/\s/g, "")}`}
                      className="text-gray-600 text-sm hover:text-[#CC0000] transition-colors font-medium"
                    >
                      📞 {num}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Directions Button */}
            <motion.a
              href="https://maps.google.com/?q=Mogappair+West+Chennai+600037"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 bg-[#1a237e] text-white font-extrabold uppercase tracking-widest text-sm py-4 hover:bg-[#CC0000] transition-colors duration-300"
            >
              <Navigation size={18} />
              Get Directions
            </motion.a>

            {/* Open 24x7 Badge */}
            <div className="bg-[#CC0000] p-4 text-center">
              <p className="text-white font-extrabold uppercase tracking-widest text-sm">
                🕐 Open 24x7
              </p>
              <p className="text-white/80 text-xs mt-1">
                Client visits welcome at our main office
              </p>
            </div>

          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 md:mt-16 bg-[#1a237e] p-8 md:p-10 text-center relative overflow-hidden"
        >
          <div className="absolute left-0 top-0 w-2 h-full bg-[#CC0000]" />
          <div className="absolute right-0 top-0 w-2 h-full bg-[#CC0000]" />

          <h3 className="text-2xl md:text-3xl font-extrabold text-white uppercase mb-3">
            Ready To Move?{" "}
            <span className="text-[#CC0000]">Call Us Now!</span>
          </h3>
          <p className="text-white/70 text-sm md:text-lg mb-6 md:mb-8">
            Get a free quote in minutes — our team is ready 24x7!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {["+91 8248526556", "+91 9787623468", "+91 9176360162"].map((num) => (
              <motion.a
                key={num}
                href={`tel:${num.replace(/\s/g, "")}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-2 bg-[#CC0000] text-white font-bold uppercase tracking-widest text-sm py-3 px-6 hover:bg-[#aa0000] transition-colors duration-200"
              >
                <Phone size={16} />
                {num}
              </motion.a>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}