"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const stats = [
  { label: "Years Experience", value: 15, suffix: "+", icon: "🏆" },
  { label: "Happy Customers", value: 5000, suffix: "+", icon: "😊" },
  { label: "Branch Offices", value: 4, suffix: "", icon: "🏢" },
  { label: "Always Available", value: 24, suffix: "x7", icon: "📞" },
];

function CountUp({
  target,
  suffix,
  start,
}: {
  target: number;
  suffix: string;
  start: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let current = 0;
    const steps = 60;
    const increment = target / steps;
    const interval = 2000 / steps;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, interval);
    return () => clearInterval(timer);
  }, [start, target]);

  return <span>{count}{suffix}</span>;
}

export default function StatsCounter() {
  const [started, setStarted] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#1a237e] py-10 md:py-14 px-4 relative overflow-hidden"
    >
      {/* Subtle bg accents */}
      <div className="absolute top-0 right-0 w-60 h-60 bg-[#CC0000]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-white/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-10"
        >
          <div className="inline-block bg-[#CC0000] text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 mb-3">
            Our Numbers
          </div>
          <h2 className="text-xl md:text-3xl font-bold text-white uppercase leading-tight">
            Our <span className="text-[#CC0000]">Achievements</span> In Numbers
          </h2>
          <div className="flex items-center justify-center gap-3 mt-3">
            <div className="h-[1px] w-10 bg-white/20" />
            <div className="w-1.5 h-1.5 bg-[#CC0000] rounded-full" />
            <div className="h-[1px] w-10 bg-white/20" />
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -3 }}
              className="relative bg-white/5 border border-white/10 p-4 md:p-6 text-center group hover:bg-white/10 transition-all duration-300 overflow-hidden rounded-sm"
            >
              {/* Red top accent on hover */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-[#CC0000] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              {/* Icon */}
              <div className="text-xl md:text-2xl mb-2">
                {stat.icon}
              </div>

              {/* Number */}
              <div className="text-2xl md:text-4xl font-bold text-white mb-1">
                <CountUp target={stat.value} suffix={stat.suffix} start={started} />
              </div>

              {/* Thin divider */}
              <div className="w-6 h-[1px] bg-[#CC0000] mx-auto my-2" />

              {/* Label */}
              <p className="text-white/60 group-hover:text-white/90 font-medium uppercase text-xs tracking-widest transition-colors duration-300">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}