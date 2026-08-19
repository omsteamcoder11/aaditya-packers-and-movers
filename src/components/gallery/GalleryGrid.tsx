"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

type GalleryImage = {
  id: number;
  src: string;
  alt: string;
  category: string;
};

const images: GalleryImage[] = [
  // Packing
  { id: 1, src: "/images/packers1.webp", alt: "Professional Packing Service", category: "Packing" },
  { id: 2, src: "/images/packers2.webp", alt: "Expert Packing Team", category: "Packing" },
  { id: 3, src: "/images/packers3.webp", alt: "Careful Packing Process", category: "Packing" },
  { id: 4, src: "/images/packers4.webp", alt: "Secure Packing Materials", category: "Packing" },
  { id: 5, src: "/images/packers5.webp", alt: "Professional Packers", category: "Packing" },
  { id: 6, src: "/images/packers6.webp", alt: "Quality Packing Service", category: "Packing" },
  { id: 7, src: "/images/packing1.webp", alt: "Bubble Wrap Packing", category: "Packing" },
  { id: 8, src: "/images/packing2.webp", alt: "Box Packing Service", category: "Packing" },
  { id: 9, src: "/images/packing3.webp", alt: "Safe Packing Method", category: "Packing" },
  // Loading
  { id: 10, src: "/images/loading1.webp", alt: "Safe Loading Process", category: "Loading" },
  { id: 11, src: "/images/loading3.webp", alt: "Professional Loading Team", category: "Loading" },
  { id: 12, src: "/images/loading4.webp", alt: "Careful Loading Service", category: "Loading" },
  // Transport
  { id: 13, src: "/images/transport.webp", alt: "Transport Service", category: "Transport" },
  { id: 14, src: "/images/transport2.webp", alt: "Moving Truck", category: "Transport" },
  { id: 15, src: "/images/transport3.webp", alt: "Safe Transportation", category: "Transport" },
  // Shifting
  { id: 16, src: "/images/shifiting3.webp", alt: "Household Shifting", category: "Shifting" },
  { id: 17, src: "/images/shifiting4.webp", alt: "Office Shifting Service", category: "Shifting" },
  { id: 18, src: "/images/shifiting5.webp", alt: "Professional Shifting", category: "Shifting" },
];

const categories = ["All", "Packing", "Loading", "Transport", "Shifting"];

// Tiny shimmer placeholder shown while each image loads (avoids blank pop-in)
const shimmer = (w: number, h: number) => `
<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g">
      <stop stop-color="#e5e7eb" offset="20%" />
      <stop stop-color="#f3f4f6" offset="50%" />
      <stop stop-color="#e5e7eb" offset="70%" />
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="#e5e7eb" />
  <rect id="r" width="${w}" height="${h}" fill="url(#g)" />
</svg>`;

const toBase64 = (str: string) =>
  typeof window === "undefined"
    ? Buffer.from(str).toString("base64")
    : window.btoa(str);

const blurDataURL = `data:image/svg+xml;base64,${toBase64(shimmer(700, 475))}`;

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered: GalleryImage[] =
    activeCategory === "All"
      ? images
      : images.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const prevImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      lightboxIndex === 0 ? filtered.length - 1 : lightboxIndex - 1
    );
  };

  const nextImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      lightboxIndex === filtered.length - 1 ? 0 : lightboxIndex + 1
    );
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") prevImage();
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "Escape") closeLightbox();
  };

  return (
    <section className="w-full bg-white py-12 md:py-20 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-10"
        >
          <div className="inline-block bg-[#CC0000] text-white text-xs md:text-sm font-bold uppercase tracking-widest px-5 py-2 mb-4 md:mb-6">
            Browse
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1a237e] uppercase">
            Our <span className="text-[#CC0000]">Work</span> In Pictures
          </h2>
          <div className="flex items-center justify-center gap-3 my-4 md:my-6">
            <div className="h-[2px] w-12 md:w-16 bg-[#CC0000]" />
            <div className="w-3 h-3 bg-[#CC0000]" />
            <div className="h-[2px] w-12 md:w-16 bg-[#CC0000]" />
          </div>
          <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto">
            Browse through our work — every image reflects our commitment to
            safe, professional, and on-time moving services.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 md:px-6 py-2 text-xs md:text-sm font-bold uppercase tracking-widest border-2 transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#CC0000] border-[#CC0000] text-white"
                  : "bg-white border-[#1a237e] text-[#1a237e] hover:bg-[#1a237e] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Image Count */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 text-xs uppercase tracking-widest mb-6"
        >
          Showing <span className="text-[#CC0000] font-bold">{filtered.length}</span> of{" "}
          <span className="text-[#1a237e] font-bold">{images.length}</span> photos
        </motion.p>

        {/* Image Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 20 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.3) }}
                className="relative group overflow-hidden bg-gray-100 aspect-[4/3] cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  placeholder="blur"
                  blurDataURL={blurDataURL}
                  priority={index < 3}
                  loading={index < 3 ? undefined : "lazy"}
                />

                {/* Category Badge — always visible */}
                <div className="absolute top-3 left-3 bg-[#CC0000] text-white text-xs font-bold uppercase px-3 py-1">
                  {image.category}
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#1a237e]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 px-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    className="w-14 h-14 border-2 border-white flex items-center justify-center"
                  >
                    <ZoomIn size={28} className="text-white" />
                  </motion.div>
                  <p className="text-white font-bold uppercase tracking-widest text-xs md:text-sm text-center">
                    {image.alt}
                  </p>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
            onClick={closeLightbox}
            onKeyDown={handleKeyDown}
            tabIndex={0}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-3 right-3 md:top-5 md:right-5 w-10 h-10 md:w-12 md:h-12 bg-[#CC0000] text-white flex items-center justify-center hover:bg-[#aa0000] transition-colors z-10"
            >
              <X size={20} />
            </button>

            {/* Prev Button */}
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-2 md:left-5 w-10 h-10 md:w-12 md:h-12 bg-[#CC0000] text-white flex items-center justify-center hover:bg-[#aa0000] transition-colors z-10"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative w-[90vw] md:w-[80vw] max-w-4xl aspect-[4/3] mx-12 md:mx-16"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].alt}
                fill
                sizes="(max-width: 768px) 90vw, 80vw"
                className="object-contain"
                placeholder="blur"
                blurDataURL={blurDataURL}
                priority
              />
            </motion.div>

            {/* Next Button */}
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-2 md:right-5 w-10 h-10 md:w-12 md:h-12 bg-[#CC0000] text-white flex items-center justify-center hover:bg-[#aa0000] transition-colors z-10"
            >
              <ChevronRight size={22} />
            </button>

            {/* Caption */}
            <div className="absolute bottom-4 md:bottom-6 left-0 right-0 text-center px-4">
              <p className="text-white font-bold uppercase tracking-widest text-xs md:text-sm">
                {filtered[lightboxIndex].alt}
              </p>
              <p className="text-white/50 text-xs mt-1">
                {lightboxIndex + 1} / {filtered.length}
              </p>
              {/* Dot Indicators */}
              <div className="flex justify-center gap-2 mt-3">
                {filtered.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => { e.stopPropagation(); setLightboxIndex(i); }}
                    className={`w-2 h-2 transition-all duration-300 ${
                      i === lightboxIndex
                        ? "bg-[#CC0000] w-6"
                        : "bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}