"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { SectionHead } from "@/components/ui/shared";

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

const labelClass = "mb-2 block text-[15px] font-bold text-[var(--navy)]";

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
    // The form is taller than the thank-you message, so bring the message into view.
    requestAnimationFrame(() => document.getElementById("quote-form")?.scrollIntoView());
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

  const field = (name: keyof FormData, label: string, placeholder: string, type = "text", required = true) => (
    <div>
      <label htmlFor={name} className={labelClass}>{label}{required && " *"}</label>
      <input
        id={name}
        type={type}
        name={name}
        value={formData[name]}
        onChange={handleChange}
        placeholder={placeholder}
        className="field"
        required={required}
      />
    </div>
  );

  return (
    <section id="quote-form" style={{ scrollMarginTop: "var(--navbar-h)" }} className="section bg-[var(--navy)]">
      <div className="wrap">
        <SectionHead
          dark
          tag="Enquire Now"
          title={<>Get A <span className="text-[var(--red-on-dark)]">Free</span> Quote</>}
          text="Fill in your details and we will get back to you within minutes!"
        />

        {submitted ? (
          <div className="mx-auto max-w-4xl rounded-[14px] bg-white px-6 py-14 text-center">
            <CheckCircle size={60} className="mx-auto text-[#0b7a4b]" aria-hidden="true" />
            <h3 className="title mt-6 !text-[clamp(24px,2.8vw,34px)]">Enquiry Sent Successfully!</h3>
            <p className="mx-auto mb-8 mt-3 max-w-xl text-lg text-[var(--body-text)]">
              Your details have been shared with our team. We will call you back within minutes!
            </p>
            <button onClick={handleReset} className="btn btn-red">Submit Another Enquiry</button>
          </div>
        ) : (
          <div className="mx-auto max-w-4xl rounded-[14px] bg-white p-5 sm:p-8 md:p-10">
            <div className="grid gap-5 md:grid-cols-2 md:gap-6">
              {field("name", "Full Name", "Enter your full name")}
              {field("phone", "Phone Number", "Enter your phone number", "tel")}
              {field("email", "Email Address", "Enter your email address", "email", false)}
              <div>
                <label htmlFor="service" className={labelClass}>Service Required *</label>
                <select id="service" name="service" value={formData.service} onChange={handleChange} className="field" required>
                  <option value="">Select a service</option>
                  {services.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              {field("fromLocation", "Moving From", "Enter pickup location")}
              {field("toLocation", "Moving To", "Enter drop location")}
              <div className="md:col-span-2">
                <label htmlFor="message" className={labelClass}>Additional Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Any additional details about your move..."
                  rows={4}
                  className="field"
                />
              </div>
            </div>
            <button onClick={handleSubmit} disabled={loading} className="btn btn-red mt-6 w-full !min-h-[54px]">
              {loading ? "Opening WhatsApp..." : "Submit Enquiry"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
