"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Send, CheckCircle, User, Phone, MapPin, Package } from "lucide-react";

type FormData = {
  name: string;
  phone: string;
  email: string;
  fromLocation: string;
  toLocation: string;
  service: string;
  message: string;
};

const services = [
  "Packing & Unpacking",
  "Loading & Unloading",
  "Transportation",
  "Household Shifting",
  "Office Shifting",
  "Vehicle Transport",
];

const WHATSAPP_NUMBER = "9787623468";

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    fromLocation: "",
    toLocation: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const buildWhatsAppMessage = () => {
    return (
      `Hello Aaditya Packers & Movers! \n\n` +
      `I would like to get a free quote.\n\n` +
      `Name: ${formData.name}\n` +
      `Phone: ${formData.phone}\n` +
      `Email: ${formData.email || "N/A"}\n` +
      `Service: ${formData.service}\n` +
      `Moving From: ${formData.fromLocation}\n` +
      `Moving To: ${formData.toLocation}\n` +
      `Message: ${formData.message || "N/A"}\n\n` +
      `Please provide a quote. Thank you!`
    );
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.phone ||
      !formData.service ||
      !formData.fromLocation ||
      !formData.toLocation
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    const message = buildWhatsAppMessage();
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/91${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    const link = document.createElement("a");
    link.href = whatsappURL;
    link.target = "_blank";
    link.rel = "noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    await new Promise((resolve) => setTimeout(resolve, 3000));

    setLoading(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: "",
      phone: "",
      email: "",
      fromLocation: "",
      toLocation: "",
      service: "",
      message: "",
    });
  };

  return (
    <section id="quote-form" style={{ scrollMarginTop: "var(--navbar-h)" }} className="w-full bg-[#1a237e] py-12 md:py-20 px-4 relative overflow-hidden">

      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="absolute left-0 top-0 w-2 h-full bg-[#CC0000]" />

      <div className="max-w-4xl mx-auto relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-14"
        >
          <div className="inline-block bg-[#CC0000] text-white text-xs md:text-sm font-bold uppercase tracking-widest px-5 py-2 mb-4 md:mb-6">
            Enquire Now
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white uppercase">
            Get A <span className="text-[#CC0000]">Free</span> Quote
          </h2>
          <div className="flex items-center justify-center gap-3 my-4 md:my-6">
            <div className="h-[2px] w-12 md:w-16 bg-[#CC0000]" />
            <div className="w-3 h-3 bg-[#CC0000]" />
            <div className="h-[2px] w-12 md:w-16 bg-[#CC0000]" />
          </div>
          <p className="text-white/70 text-sm md:text-lg max-w-2xl mx-auto">
            Fill in your details and we will get back to you within minutes!
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white p-10 md:p-16 text-center"
          >
            <CheckCircle size={64} className="text-[#CC0000] mx-auto mb-6" />
            <h3 className="text-2xl md:text-3xl font-extrabold text-[#1a237e] uppercase mb-3">
              Enquiry Sent Successfully!
            </h3>
            <p className="text-gray-600 text-base md:text-lg mb-8">
              Your details have been shared with our team. We will call you back within minutes!
            </p>
            <button
              onClick={handleReset}
              className="bg-[#CC0000] text-white font-bold uppercase tracking-widest text-sm py-3 px-8 hover:bg-[#aa0000] transition-colors duration-200"
            >
              Submit Another Enquiry
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-6 md:p-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">

              <div className="flex flex-col gap-2">
                <label className="text-[#1a237e] text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <User size={14} className="text-[#CC0000]" />
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="border-2 border-[#1a237e]/20 px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#CC0000] transition-colors duration-200"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[#1a237e] text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <Phone size={14} className="text-[#CC0000]" />
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="border-2 border-[#1a237e]/20 px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#CC0000] transition-colors duration-200"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[#1a237e] text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <Send size={14} className="text-[#CC0000]" />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className="border-2 border-[#1a237e]/20 px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#CC0000] transition-colors duration-200"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[#1a237e] text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <Package size={14} className="text-[#CC0000]" />
                  Service Required *
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="border-2 border-[#1a237e]/20 px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#CC0000] transition-colors duration-200 bg-white"
                  required
                >
                  <option value="">Select a service</option>
                  {services.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[#1a237e] text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <MapPin size={14} className="text-[#CC0000]" />
                  Moving From *
                </label>
                <input
                  type="text"
                  name="fromLocation"
                  value={formData.fromLocation}
                  onChange={handleChange}
                  placeholder="Enter pickup location"
                  className="border-2 border-[#1a237e]/20 px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#CC0000] transition-colors duration-200"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[#1a237e] text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <MapPin size={14} className="text-[#CC0000]" />
                  Moving To *
                </label>
                <input
                  type="text"
                  name="toLocation"
                  value={formData.toLocation}
                  onChange={handleChange}
                  placeholder="Enter drop location"
                  className="border-2 border-[#1a237e]/20 px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#CC0000] transition-colors duration-200"
                  required
                />
              </div>

              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-[#1a237e] text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <Send size={14} className="text-[#CC0000]" />
                  Additional Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Any additional details about your move..."
                  rows={4}
                  className="border-2 border-[#1a237e]/20 px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#CC0000] transition-colors duration-200 resize-none"
                />
              </div>

            </div>

            <motion.button
              onClick={handleSubmit}
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 md:mt-8 w-full flex items-center justify-center gap-3 bg-[#CC0000] text-white font-extrabold uppercase tracking-widest text-sm py-4 hover:bg-[#aa0000] transition-colors duration-200 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                  Opening WhatsApp...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Submit Enquiry — Get Free Quote
                </>
              )}
            </motion.button>

          </motion.div>
        )}
      </div>
    </section>
  );
}