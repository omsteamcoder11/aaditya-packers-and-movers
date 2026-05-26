"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const steps = [
  {
    title: "Placing Order",
    image: "/images/hero1.webp",
  },
  {
    title: "Quality Packing",
    image: "/images/packing1.webp",
  },
  {
    title: "Safe Moving",
    image: "/images/loading1.webp",
  },
  {
    title: "Timely Delivery",
    image: "/images/transport.webp",
  },
];

function useInView(ref: React.RefObject<HTMLElement>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.1 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

export default function OurProcess() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef as React.RefObject<HTMLElement>);

  return (
    <section ref={sectionRef} className="process-section">
      {/* Section Header */}
      <div className={`process-header ${inView ? "visible" : ""}`}>
        <span className="process-badge">Our Process</span>
        <h2 className="process-heading">We Make Your Move Easy</h2>
      </div>

      {/* Cards Grid */}
      <div className="process-grid">
        {steps.map((step, i) => (
          <div
            key={i}
            className={`process-card ${inView ? "visible" : ""}`}
            style={{ transitionDelay: `${i * 0.12}s` }}
          >
            {/* Image Container with Custom Theme Tint Alignment */}
            <div className="card-img-wrap">
              <Image
                src={step.image}
                alt={step.title}
                fill
                className="card-img"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                priority={i < 2}
              />
              {/* 🎨 Anti-brown tone blending overlay layer */}
              <div className="card-theme-tint" />
            </div>

            {/* Overlapping Bottom Floating Box */}
            <div className="card-label">
              <h3 className="card-title">{step.title}</h3>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .process-section {
          padding: 80px 24px 140px;
          background: #ffffff;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          overflow: hidden;
        }

        /* Animated Title Header */
        .process-header {
          text-align: center;
          margin: 0 auto 72px;
          opacity: 0;
          transform: translateY(25px);
          transition: opacity 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), 
                      transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .process-header.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .process-badge {
          display: inline-block;
          color: #c0392b;
          font-size: 13px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          border-bottom: 2px solid #c0392b;
          padding-bottom: 4px;
          margin-bottom: 14px;
        }

        .process-heading {
          font-size: clamp(26px, 3.8vw, 36px);
          font-weight: 800;
          color: #0c2340; /* Matches your premium navy header */
          margin: 0;
          letter-spacing: -0.02em;
        }

        /* Responsive Grid Display */
        .process-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
        }

        @media (max-width: 1024px) {
          .process-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 72px 24px;
          }
        }

        @media (max-width: 640px) {
          .process-grid {
            grid-template-columns: 1fr;
            gap: 76px 0;
          }
        }

        /* --- ⚡ PREMIUM FULL CARD LIFT & ZOOM ⚡ --- */
        .process-card {
          position: relative;
          opacity: 0;
          transform: translateY(35px);
          transform-style: preserve-3d;
          will-change: transform; 
          transition: opacity 0.6s ease, 
                      transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .process-card.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Complete card zoom on hover */
        .process-card:hover {
          transform: scale(1.04) translateY(-6px); 
          z-index: 10;
        }

        /* Image Mask Frame */
        .card-img-wrap {
          position: relative;
          width: 100%;
          height: 270px;
          overflow: hidden;
          background-color: #0c2340; /* Navy fallback base */
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
          border-radius: 4px;
        }

        .card-img-wrap :global(.card-img) {
          object-fit: cover;
        }

        /* 🎨 THE TINT LAYER: Neutralizes brown/warm hues using brand Navy Blue */
        .card-theme-tint {
          position: absolute;
          inset: 0;
          /* Uses subtle navy overlay with luminosity/overlay mix mode to wash out yellow-browns */
          background: rgba(12, 35, 64, 0.12);
          mix-blend-mode: saturation; 
          transition: background 0.35s ease, opacity 0.35s ease;
          z-index: 1;
        }

        /* When hovered, the image reveals full crystal-clear clarity inside your red frame */
        .process-card:hover .card-theme-tint {
          background: rgba(192, 57, 43, 0.05);
          mix-blend-mode: normal;
        }

        /* Half-Way Overlapping Label Base Layout */
        .card-label {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translate(-50%, 50%); 
          width: 86%;
          background: #ffffff;
          padding: 18px 12px;
          text-align: center;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
          transition: background 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94), 
                      box-shadow 0.35s ease;
          z-index: 3;
          backface-visibility: hidden;
        }

        /* HOVER COLOR SWITCH: Flips immediately to clean crisp red box */
        .process-card:hover .card-label {
          background: #db230e; /* True Logistics Red */
          box-shadow: 0 15px 32px rgba(192, 57, 43, 0.35);
        }

        /* Inner Text Customization */
        .card-title {
          font-size: 17px;
          font-weight: 700;
          color: #0c2340; /* Brand Navy */
          margin: 0;
          white-space: nowrap;
          letter-spacing: -0.01em;
          transition: color 0.3s ease;
        }

        .process-card:hover .card-title {
          color: #ffffff; /* Turns clean white */
        }
      `}</style>
    </section>
  );
}



