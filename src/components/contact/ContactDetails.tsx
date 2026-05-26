"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";

const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    lines: ["85319 91999", "85310 91999", "95000 36812"],
    action: "tel:8531991999",
    actionLabel: "Call Now",
    bg: "#1a237e",
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["viknesh.682@gmail.com", "starpackersmovers29@gmail.com"],
    action: "mailto:viknesh.682@gmail.com",
    actionLabel: "Send Email",
    bg: "#CC0000",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    lines: [
      "No: 7/499, 10th Cross Street,",
      "7th Block, Mogappair West,",
      "Chennai - 600037.",
    ],
    action: "https://maps.google.com/?q=Mogappair+West+Chennai",
    actionLabel: "Get Directions",
    bg: "#1a237e",
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Monday - Sunday", "Open 24 Hours", "Client Visit @ Vanagaram 24x7"],
    action: "tel:8531991999",
    actionLabel: "Book Now",
    bg: "#CC0000",
  },
];

export default function ContactDetails() {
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
            Reach Us
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1a237e] uppercase">
            Our <span className="text-[#CC0000]">Contact</span> Details
          </h2>
          <div className="flex items-center justify-center gap-3 my-4 md:my-6">
            <div className="h-[2px] w-12 md:w-16 bg-[#CC0000]" />
            <div className="w-3 h-3 bg-[#CC0000]" />
            <div className="h-[2px] w-12 md:w-16 bg-[#CC0000]" />
          </div>
          <p className="text-gray-500 text-sm md:text-lg max-w-2xl mx-auto">
            Multiple ways to reach us — call, email, or visit us directly.
            We are always happy to help!
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-10 md:mb-16">
          {contactCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="border-2 border-[#1a237e]/10 overflow-hidden group"
            >
              {/* Top Bar */}
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="h-1 bg-[#CC0000]"
              />

              <div className="p-6 md:p-8">
                {/* Icon */}
                <div
                  className="w-14 h-14 flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: card.bg }}
                >
                  <card.icon size={24} className="text-white" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-extrabold text-[#1a237e] uppercase mb-3">
                  {card.title}
                </h3>

                {/* Divider */}
                <div className="w-10 h-[2px] bg-[#CC0000] mb-4" />

                {/* Lines */}
                <div className="space-y-1 mb-6">
                  {card.lines.map((line, i) => (
                    <p key={i} className="text-gray-600 text-sm leading-relaxed">
                      {line}
                    </p>
                  ))}
                </div>

                {/* Action Button */}
                
                <a  href={card.action}
                  target={card.action.startsWith("https") ? "_blank" : undefined}
                  rel={card.action.startsWith("https") ? "noopener noreferrer" : undefined}
                  className="w-full flex items-center justify-center gap-2 bg-[#1a237e] text-white font-bold uppercase tracking-widest text-xs py-3 px-4 hover:bg-[#CC0000] transition-colors duration-300"
                >
                  {card.actionLabel}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* WhatsApp Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#1a237e] p-6 md:p-10 relative overflow-hidden"
        >
          {/* Left & Right Red Accents */}
          <div className="absolute left-0 top-0 w-2 h-full bg-[#CC0000]" />
          <div className="absolute right-0 top-0 w-2 h-full bg-[#CC0000]" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 px-4">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <MessageCircle size={24} className="text-[#CC0000]" />
                <h3 className="text-xl md:text-2xl font-extrabold text-white uppercase">
                  Chat on WhatsApp
                </h3>
              </div>
              <p className="text-white/70 text-sm md:text-base">
                Get instant replies — send us a message on WhatsApp right now!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              {[
                { label: "85319 91999", number: "918531991999" },
                { label: "85310 91999", number: "918531091999" },
                { label: "95000 36812", number: "919500036812" },
              ].map((wa) => (
                <motion.a
                  key={wa.number}
                  href={`https://wa.me/${wa.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold uppercase tracking-widest text-xs py-3 px-5 hover:bg-[#1ebe57] transition-colors duration-200"
                >
                  <MessageCircle size={16} />
                  {wa.label}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}