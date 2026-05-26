"use client";

import { motion } from "framer-motion";
import { MapPin, Building2, Clock, Trophy, Star } from "lucide-react";
import { useEffect, useRef } from "react";

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const setSize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    setSize();

    const particles: {
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; r: number; g: number; b: number;
    }[] = [];

    const colors = [
      { r: 204, g: 0, b: 0 },
      { r: 255, g: 255, b: 255 },
      { r: 74, g: 95, b: 212 },
    ];

    for (let i = 0; i < 60; i++) {
      const c = colors[Math.floor(Math.random() * colors.length)];
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
        r: c.r, g: c.g, b: c.b,
      });
    }

    let animId: number;

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255,255,255,${0.04 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.4;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${p.opacity})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      animId = requestAnimationFrame(draw);
    }

    draw();

    const handleResize = () => setSize();
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-[1]" />;
}

const stats = [
  { value: "4", label: "Branch Offices", icon: Building2 },
  { value: "24x7", label: "Always Open", icon: Clock },
  { value: "5000+", label: "Happy Customers", icon: Star },
  { value: "15+", label: "Years Serving", icon: Trophy },
];

export default function BranchesHero() {
  return (
    <section className="w-full bg-[#1a237e] overflow-hidden relative min-h-[460px] md:min-h-[520px] flex items-center">

      <ParticleCanvas />

      {/* Glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#CC0000]/20 rounded-full blur-[80px] z-[1] pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#CC0000]/10 rounded-full blur-[80px] z-[1] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 w-full px-5 py-16 md:py-24">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <div className="inline-flex items-center gap-2 bg-[#CC0000] text-white text-[11px] font-bold uppercase tracking-[0.2em] px-5 py-2.5">
            <MapPin size={13} />
            Our Locations
          </div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-4xl sm:text-5xl md:text-[64px] font-extrabold text-white uppercase text-center leading-[1.1] tracking-tight"
        >
          Our{" "}
          <span className="text-[#CC0000]">Branch</span>{" "}
          Offices
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex items-center justify-center gap-4 mt-6 mb-5 origin-center"
        >
          <div className="h-[1.5px] w-16 bg-gradient-to-r from-transparent to-[#CC0000]" />
          <div className="w-2.5 h-2.5 bg-[#CC0000] rotate-45" />
          <div className="h-[1.5px] w-16 bg-gradient-to-l from-transparent to-[#CC0000]" />
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-white/80 text-sm md:text-base max-w-lg mx-auto text-center leading-relaxed"
        >
          Serving Chennai and beyond with{" "}
          <span className="text-[#CC0000] font-semibold">4 strategic branch offices</span>.
          Walk in anytime — we are open{" "}
          <span className="text-[#CC0000] font-semibold">24x7</span> for you.
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-12"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.65 + index * 0.08 }}
                whileHover={{ scale: 1.04, transition: { duration: 0.2 } }}
                className="group relative bg-white/[0.05] hover:bg-white/[0.09] transition-all duration-300 px-4 py-5 text-center overflow-hidden"
              >
                {/* Top red accent line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#CC0000] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                {/* Icon */}
                <div className="flex justify-center mb-2">
                  <Icon size={18} className="text-[#CC0000] opacity-70" />
                </div>

                <p className="text-white font-extrabold text-2xl md:text-3xl leading-none">
                  {stat.value}
                </p>
                <p className="text-white/50 text-[10px] uppercase tracking-[0.18em] mt-2">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}