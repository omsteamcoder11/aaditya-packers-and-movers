"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { SectionHead } from "@/components/ui/shared";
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
    <section className="section bg-white">
      <div className="wrap">

        <SectionHead
          tag="Browse"
          title={<>Our <span className="text-[var(--red)]">Work</span> In Pictures</>}
          text="Browse through our work — every image reflects our commitment to safe, professional, and on-time moving services."
        />

        {/* Category Filter */}
        <div className="mb-6 flex flex-wrap justify-center gap-2 md:gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`btn !min-h-11 !px-5 ${activeCategory === cat ? "btn-red" : "border-2 border-[var(--navy)] bg-white text-[var(--navy)] hover:bg-[var(--navy)] hover:text-white"}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Count */}
        <p className="mb-6 text-center text-base text-[var(--body-text)]">
          Showing <span className="text-[#CC0000] font-bold">{filtered.length}</span> of{" "}
          <span className="text-[#1a1a6e] font-bold">{images.length}</span> photos
        </p>

        {/* Image Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 20 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.3) }}
                className="relative group overflow-hidden rounded-[14px] bg-gray-100 aspect-[4/3] cursor-pointer"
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
                <div className="absolute top-3 left-3 rounded-md bg-[#CC0000] px-3 py-2 text-sm font-bold leading-none text-white">
                  {image.category}
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#1a1a6e]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 px-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    className="w-14 h-14 rounded-full border-2 border-white flex items-center justify-center"
                  >
                    <ZoomIn size={28} className="text-white" />
                  </motion.div>
                  <p className="text-white font-bold text-lg text-center">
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
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center outline-none"
            onClick={closeLightbox}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            ref={(el) => el?.focus()}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              aria-label="Close photo"
              className="absolute top-3 right-3 md:top-5 md:right-5 w-11 h-11 md:w-12 md:h-12 rounded-lg bg-[#CC0000] text-white flex items-center justify-center hover:bg-[#1a1a6e] transition-colors z-10"
            >
              <X size={20} />
            </button>

            {/* Prev Button */}
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              aria-label="Previous photo"
              className="absolute left-2 md:left-5 w-11 h-11 md:w-12 md:h-12 rounded-lg bg-[#CC0000] text-white flex items-center justify-center hover:bg-[#1a1a6e] transition-colors z-10"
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
              className="relative w-[90vw] md:w-[80vw] max-w-4xl max-h-[calc(100dvh-210px)] aspect-[4/3] mx-12 md:mx-16"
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
              aria-label="Next photo"
              className="absolute right-2 md:right-5 w-11 h-11 md:w-12 md:h-12 rounded-lg bg-[#CC0000] text-white flex items-center justify-center hover:bg-[#1a1a6e] transition-colors z-10"
            >
              <ChevronRight size={22} />
            </button>

            {/* Caption */}
            <div className="absolute bottom-4 md:bottom-6 left-0 right-0 text-center px-4">
              <p className="text-white font-bold text-base">
                {filtered[lightboxIndex].alt}
              </p>
              <p className="text-white/80 text-sm mt-1">
                {lightboxIndex + 1} / {filtered.length}
              </p>
              {/* Dot Indicators */}
              <div className="hidden sm:flex justify-center gap-2 mt-3">
                {filtered.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => { e.stopPropagation(); setLightboxIndex(i); }}
                    aria-label={`Photo ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === lightboxIndex
                        ? "bg-[#ff6b6b] w-6"
                        : "bg-white/50 w-2"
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