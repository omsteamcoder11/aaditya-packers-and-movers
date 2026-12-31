"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const milestones = [
  { year: "2006", label: "Company Founded", icon: "🏢" },
  { year: "2010", label: "Expanded to Kerala & Karnataka", icon: "🗺️" },
  { year: "2015", label: "Reached 1000+ Customers", icon: "🎉" },
  { year: "2024", label: "4 Branches & 5000+ Customers", icon: "🚀" },
];

function CountUp({ target, duration = 2 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function CompanyStory() {
  return (
    <section className="w-full bg-white py-12 md:py-20 px-4 relative overflow-hidden">

      {/* Subtle background watermark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-100 font-extrabold text-[100px] md:text-[180px] uppercase select-none pointer-events-none leading-none">
        2006
      </div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <div className="inline-block bg-[#CC0000] text-white text-xs font-bold uppercase tracking-widest px-5 py-2 mb-4">
            Our Story
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-[#1a237e] uppercase leading-tight">
            How <span className="text-[#CC0000]">We Started</span>
          </h2>
          <div className="flex items-center justify-center gap-3 my-4">
            <div className="h-[1px] w-10 md:w-14 bg-gray-300" />
            <div className="w-2 h-2 bg-[#CC0000] rounded-full" />
            <div className="h-[1px] w-10 md:w-14 bg-gray-300" />
          </div>
          <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto">
            From a small team with a big dream — to South India&apos;s most trusted moving company.
          </p>
        </motion.div>

        {/* Story Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center mb-12 md:mb-20">

          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            <div className="inline-flex items-center gap-2 border-l-4 border-[#CC0000] pl-3">
              <span className="text-[#CC0000] font-bold text-xs uppercase tracking-widest">
                Est. 2006 — Chennai, Tamil Nadu
              </span>
            </div>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              <span className="text-[#CC0000] font-semibold">Aaditya Packers & Movers</span>{" "}
              was founded in{" "}
              <span className="text-[#1a237e] font-semibold">2006</span> with a
              simple mission — to make relocation easy, affordable, and stress-free
              for every family and business.
            </p>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Starting from Chennai, we have grown into one of South India&apos;s most
              trusted moving companies, now operating across{" "}
              <span className="text-[#1a237e] font-semibold">
                Tamil Nadu, Kerala, Karnataka & Andhra Pradesh
              </span>{" "}
              with 4 branch offices.
            </p>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Over the years, we have successfully relocated{" "}
              <span className="text-[#CC0000] font-semibold">5000+ happy customers</span>,
              earning their trust through safe handling, on-time delivery, and
              exceptional service.
            </p>

            {/* Quote Block */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="border-l-4 border-[#CC0000] bg-gray-50 pl-5 py-4 pr-4"
            >
              <p className="text-[#1a237e] font-medium text-sm md:text-base italic leading-relaxed">
                &ldquo;We don&apos;t just move your belongings — we move your life with care.&rdquo;
              </p>
              <span className="text-gray-400 text-xs mt-2 block">
                — Aaditya Packers & Movers
              </span>
            </motion.div>

            {/* Mini Stats — Counter Animation */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { value: 15, suffix: "+", label: "Years" },
                { value: 5000, suffix: "+", label: "Customers" },
                { value: 4, suffix: "", label: "Branches" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="border border-gray-100 shadow-sm p-3 md:p-4 text-center group hover:border-[#CC0000] transition-colors duration-300 rounded-sm"
                >
                  <p className="text-[#CC0000] font-bold text-xl md:text-2xl">
                    <CountUp target={stat.value} />{stat.suffix}
                  </p>
                  <p className="text-gray-400 text-xs uppercase tracking-widest mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

          </motion.div>

          {/* Right - Milestone Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-3 md:gap-5"
          >
            {milestones.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-[#1a237e] text-white p-4 md:p-6 flex flex-col items-center text-center relative overflow-hidden rounded-sm"
              >
                {/* Subtle top accent */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-[#CC0000]" />

                {/* Background Number */}
                <div className="absolute bottom-0 right-0 text-white/5 font-extrabold text-5xl md:text-7xl leading-none select-none">
                  {item.year}
                </div>

                <span className="text-2xl mb-2 relative z-10">{item.icon}</span>
                <span className="text-xl md:text-2xl font-bold text-[#CC0000] relative z-10">
                  {item.year}
                </span>
                <div className="w-6 h-[1px] bg-white/30 my-2" />
                <span className="text-xs text-white/70 font-normal relative z-10 leading-relaxed">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </motion.div>

        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="text-center mb-8 md:mb-12">
            <div className="inline-block bg-[#1a237e] text-white text-xs font-bold uppercase tracking-widest px-5 py-2">
              Our Journey
            </div>
          </div>

          {/* Timeline Line */}
          <div className="hidden md:block absolute top-[88px] left-0 right-0 h-[1px] bg-gray-200 z-0" />
          <motion.div
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="hidden md:block absolute top-[88px] left-0 h-[1px] bg-[#CC0000] z-0"
          />

          {/* Timeline Items */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 relative z-10">
            {milestones.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="flex flex-col items-center text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-11 h-11 md:w-13 md:h-13 bg-[#CC0000] flex items-center justify-center text-lg md:text-xl mb-3 relative z-10 rounded-sm shadow-md"
                >
                  {item.icon}
                </motion.div>
                <span className="text-[#CC0000] font-bold text-base md:text-lg">
                  {item.year}
                </span>
                <span className="text-gray-400 text-xs mt-1 leading-relaxed max-w-[110px]">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
