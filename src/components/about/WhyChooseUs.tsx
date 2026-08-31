"use client";

import { motion } from "framer-motion";

const reasons = [
  {
    icon: "🛡️",
    title: "Safe & Secure Transportation",
    description:
      "We use high-quality packing materials and well-maintained vehicles to ensure your belongings reach safely without any damage.",
  },
  {
    icon: "👨‍💼",
    title: "Experienced & Professional Team",
    description:
      "Our trained professionals handle your goods with utmost care during packing, loading, transportation, and unloading.",
  },
  {
    icon: "⏰",
    title: "On Time Delivery Guaranteed",
    description:
      "We value your time. Our team ensures timely pickup and delivery at every location without any delays.",
  },
  {
    icon: "😊",
    title: "Customer Satisfaction is Our Priority",
    description:
      "We go the extra mile to ensure every customer is fully satisfied with our service from start to finish.",
  },
  {
    icon: "📞",
    title: "Available 24x7",
    description:
      "Our support team is available around the clock to assist you with bookings, queries, and updates anytime.",
  },
  {
    icon: "💰",
    title: "Affordable & Transparent Pricing",
    description:
      "No hidden charges. We offer competitive pricing with full transparency so you know exactly what you're paying for.",
  },
];

function ReasonCard({
  reason,
  index,
}: {
  reason: typeof reasons[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      {/* =========================================================
          MOBILE CARD
          Static card - NO FLIP
          ========================================================= */}
      <div className="sm:hidden relative bg-white border border-gray-100 shadow-sm p-5 rounded-sm overflow-hidden">
        {/* Background Number */}
        <div className="absolute top-2 right-3 text-gray-100 font-extrabold text-5xl select-none leading-none">
          {String(index + 1).padStart(2, "0")}
        </div>

        {/* Icon */}
        <div className="relative w-11 h-11 bg-[#1a237e]/5 flex items-center justify-center text-xl rounded-sm mb-4">
          {reason.icon}
        </div>

        {/* Red Accent Line */}
        <div className="w-5 h-[2px] bg-[#CC0000] mb-2" />

        {/* Title */}
        <h3 className="text-sm font-bold text-[#1a237e] uppercase leading-snug mb-2">
          {reason.title}
        </h3>

        {/* Description - Always Visible */}
        <p className="text-gray-500 text-xs leading-relaxed">
          {reason.description}
        </p>
      </div>

      {/* =========================================================
          TABLET / DESKTOP CARD
          Flip card - Only visible from sm breakpoint
          ========================================================= */}
      <div
        className="hidden sm:block relative w-full"
        style={{ perspective: "1000px" }}
      >
        <div
          className="relative w-full"
          style={{
            transformStyle: "preserve-3d",
            height: "200px",
          }}
        >
          {/* =====================================================
              FRONT FACE
              ===================================================== */}
          <div
            className="
              absolute inset-0
              bg-white
              border border-gray-100
              shadow-sm
              p-5
              flex flex-col
              justify-between
              rounded-sm
              overflow-hidden
              transition-transform
              duration-700
              ease-in-out
              group-hover:[transform:rotateX(-180deg)]
            "
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* Background Number */}
            <div className="absolute top-2 right-3 text-gray-100 font-extrabold text-5xl select-none leading-none">
              {String(index + 1).padStart(2, "0")}
            </div>

            {/* Icon */}
            <div className="w-11 h-11 bg-[#1a237e]/5 flex items-center justify-center text-xl rounded-sm">
              {reason.icon}
            </div>

            {/* Content */}
            <div>
              {/* Red Accent Line */}
              <div className="w-5 h-[2px] bg-[#CC0000] mb-2" />

              {/* Title */}
              <h3 className="text-sm font-bold text-[#1a237e] uppercase leading-snug">
                {reason.title}
              </h3>

              {/* Hover Text */}
              <p className="text-gray-300 text-xs mt-1 uppercase tracking-widest">
                Hover to learn more
              </p>
            </div>
          </div>

          {/* =====================================================
              BACK FACE
              ===================================================== */}
          <div
            className="
              absolute inset-0
              bg-[#1a237e]
              p-5
              flex flex-col
              justify-center
              gap-2.5
              rounded-sm
              overflow-hidden
              [transform:rotateX(180deg)]
              transition-transform
              duration-700
              ease-in-out
              group-hover:[transform:rotateX(0deg)]
            "
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* Icon */}
            <span className="text-xl">{reason.icon}</span>

            {/* Title */}
            <h3 className="text-xs md:text-sm font-bold text-white uppercase leading-snug">
              {reason.title}
            </h3>

            {/* Red Accent Line */}
            <div className="w-5 h-[1px] bg-[#CC0000]" />

            {/* Description */}
            <p className="text-white/70 text-xs leading-relaxed">
              {reason.description}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-gray-50 py-12 md:py-20 px-4 relative overflow-hidden">
      {/* =========================================================
          BACKGROUND ACCENTS
          ========================================================= */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#1a237e]/5 rounded-full blur-3xl" />

      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#CC0000]/5 rounded-full blur-3xl" />

      {/* =========================================================
          MAIN CONTAINER
          ========================================================= */}
      <div className="max-w-6xl mx-auto relative z-10">
        {/* =======================================================
            SECTION HEADER
            ======================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-14"
        >
          {/* Label */}
          <div className="inline-block bg-[#CC0000] text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 mb-4">
            Why Us
          </div>

          {/* Heading */}
          <h2 className="text-2xl md:text-4xl font-bold text-[#1a237e] uppercase leading-tight">
            Why Choose{" "}
            <span className="text-[#CC0000]">Aaditya Packers</span>{" "}
            &amp; Movers
          </h2>

          {/* Decorative Line */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-[1px] w-10 md:w-14 bg-gray-300" />

            <div className="w-2 h-2 bg-[#CC0000] rounded-full" />

            <div className="h-[1px] w-10 md:w-14 bg-gray-300" />
          </div>

          {/* Description */}
          <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto mt-4 leading-relaxed">
            We are committed to making your move smooth, safe, and stress-free
            every single time.
          </p>
        </motion.div>

        {/* =======================================================
            CARDS GRID
            ======================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {reasons.map((reason, index) => (
            <ReasonCard
              key={index}
              reason={reason}
              index={index}
            />
          ))}
        </div>

        {/* =======================================================
            BOTTOM CTA
            ======================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 md:mt-14 bg-white border border-gray-100 shadow-sm p-6 md:p-10 text-center rounded-sm"
        >
          {/* CTA Heading */}
          <h3 className="text-lg md:text-2xl font-bold text-[#1a237e] uppercase mb-2">
            Ready To Experience The{" "}
            <span className="text-[#CC0000]">Best Moving Service?</span>
          </h3>

          {/* CTA Description */}
          <p className="text-gray-400 text-sm mb-6">
            Call us now and get a free quote in minutes!
          </p>

          {/* Phone Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {["8248526556", "9787623468", "9176360162"].map((num) => (
              <motion.a
                key={num}
                href={`tel:+91${num.replace(/\s/g, "")}`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="
                  flex items-center justify-center gap-2
                  bg-[#CC0000]
                  text-white
                  font-bold
                  uppercase
                  tracking-widest
                  text-xs
                  py-3
                  px-6
                  hover:bg-[#aa0000]
                  transition-colors
                  duration-200
                  rounded-sm
                "
              >
                📞 +91 {num}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}