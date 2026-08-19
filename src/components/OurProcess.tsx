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
    image: "/images/transport2.webp",
  },
];

/* =========================================================
   STATIC BLUR PLACEHOLDER
   ========================================================= */

const shimmer = (w: number, h: number) => `
<svg
  width="${w}"
  height="${h}"
  xmlns="http://www.w3.org/2000/svg"
>
  <defs>
    <linearGradient id="g">
      <stop stop-color="#0c2340" offset="20%" />
      <stop stop-color="#173a63" offset="50%" />
      <stop stop-color="#0c2340" offset="70%" />
    </linearGradient>
  </defs>

  <rect
    width="${w}"
    height="${h}"
    fill="#0c2340"
  />

  <rect
    width="${w}"
    height="${h}"
    fill="url(#g)"
  />
</svg>
`;

const toBase64 = (str: string) => {
  if (typeof window === "undefined") {
    return Buffer.from(str).toString("base64");
  }

  return window.btoa(str);
};

const blurDataURL = `data:image/svg+xml;base64,${toBase64(
  shimmer(600, 400)
)}`;

/* =========================================================
   INTERSECTION OBSERVER
   ========================================================= */

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element || inView) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);

          // No need to observe anymore once visible.
          observer.disconnect();
        }
      },
      {
        /*
         * Start the animation slightly before the section
         * reaches the viewport.
         *
         * This improves perceived performance without
         * forcing the section to render immediately.
         */
        rootMargin: "150px 0px",
        threshold: 0.05,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [ref, inView]);

  return inView;
}

/* =========================================================
   MAIN COMPONENT
   ========================================================= */

export default function OurProcess() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const inView = useInView(sectionRef);

  const [activeCard, setActiveCard] = useState<number | null>(null);

  const handleCardTap = (index: number) => {
    setActiveCard((previous) =>
      previous === index ? null : index
    );
  };

  return (
    <section
      ref={sectionRef}
      className="process-section"
    >
      {/* =====================================================
          SECTION HEADER
      ====================================================== */}

      <div
        className={`process-header ${
          inView ? "visible" : ""
        }`}
      >
        <span className="process-badge">
          Our Process
        </span>

        <h2 className="process-heading">
          We Make Your Move Easy
        </h2>
      </div>

      {/* =====================================================
          CARDS GRID
      ====================================================== */}

      <div className="process-grid">
        {steps.map((step, index) => (
          <div
            key={step.image}
            className={`process-card ${
              inView ? "visible" : ""
            } ${
              activeCard === index ? "active" : ""
            }`}
            style={{
              transitionDelay: inView
                ? `${index * 0.12}s`
                : "0s",
            }}
            onClick={() => handleCardTap(index)}
          >
            {/* =================================================
                IMAGE
            ================================================== */}

            <div className="card-img-wrap">
              <Image
                src={step.image}
                alt={step.title}
                fill
                sizes="
                  (max-width: 640px) 100vw,
                  (max-width: 1024px) 50vw,
                  25vw
                "
                placeholder="blur"
                blurDataURL={blurDataURL}
                decoding="async"
                className="card-img"
              />

              {/* Theme Tint */}
              <div className="card-theme-tint" />
            </div>

            {/* =================================================
                FLOATING LABEL
            ================================================== */}

            <div className="card-label">
              <h3 className="card-title">
                {step.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* =====================================================
          STYLES
      ====================================================== */}

      <style jsx>{`
        /* =====================================================
           SECTION
        ====================================================== */

        .process-section {
          padding: 80px 24px 140px;
          background: #ffffff;
          font-family:
            "Segoe UI",
            Tahoma,
            Geneva,
            Verdana,
            sans-serif;
          overflow: hidden;
        }

        /* =====================================================
           HEADER
        ====================================================== */

        .process-header {
          text-align: center;
          margin: 0 auto 72px;
          opacity: 0;
          transform: translateY(25px);

          transition:
            opacity 0.7s
              cubic-bezier(
                0.25,
                0.46,
                0.45,
                0.94
              ),
            transform 0.7s
              cubic-bezier(
                0.25,
                0.46,
                0.45,
                0.94
              );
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
          font-size: clamp(
            26px,
            3.8vw,
            36px
          );
          font-weight: 800;
          color: #0c2340;
          margin: 0;
          letter-spacing: -0.02em;
        }

        /* =====================================================
           GRID
        ====================================================== */

        .process-grid {
          display: grid;
          grid-template-columns: repeat(
            4,
            minmax(0, 1fr)
          );
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
        }

        /* =====================================================
           TABLET
        ====================================================== */

        @media (max-width: 1024px) {
          .process-grid {
            grid-template-columns: repeat(
              2,
              minmax(0, 1fr)
            );

            gap: 72px 24px;
          }
        }

        /* =====================================================
           MOBILE
        ====================================================== */

        @media (max-width: 640px) {
          .process-section {
            padding: 64px 20px 110px;
          }

          .process-header {
            margin-bottom: 64px;
          }

          .process-grid {
            grid-template-columns: 1fr;
            gap: 76px 0;
          }
        }

        /* =====================================================
           CARD
        ====================================================== */

        .process-card {
          position: relative;
          opacity: 0;
          transform: translateY(35px);

          /*
           * Don't permanently use will-change on every card.
           * This avoids unnecessary GPU memory usage.
           */
          transition:
            opacity 0.6s ease,
            transform 0.4s
              cubic-bezier(
                0.25,
                0.46,
                0.45,
                0.94
              );

          cursor: pointer;
        }

        .process-card.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* =====================================================
           HOVER
        ====================================================== */

        @media (hover: hover) and (pointer: fine) {
          .process-card:hover {
            transform:
              scale(1.04)
              translateY(-6px);

            z-index: 10;
          }

          .process-card:hover
            .card-theme-tint {
            background: rgba(
              192,
              57,
              43,
              0.05
            );

            mix-blend-mode: normal;
          }

          .process-card:hover
            .card-label {
            background: #db230e;

            box-shadow:
              0 15px 32px
              rgba(
                192,
                57,
                43,
                0.35
              );
          }

          .process-card:hover
            .card-title {
            color: #ffffff;
          }
        }

        /* =====================================================
           TOUCH ACTIVE STATE
        ====================================================== */

        .process-card.active {
          transform:
            scale(1.04)
            translateY(-6px);

          z-index: 10;
        }

        .process-card.active
          .card-theme-tint {
          background: rgba(
            192,
            57,
            43,
            0.05
          );

          mix-blend-mode: normal;
        }

        .process-card.active
          .card-label {
          background: #db230e;

          box-shadow:
            0 15px 32px
            rgba(
              192,
              57,
              43,
              0.35
            );
        }

        .process-card.active
          .card-title {
          color: #ffffff;
        }

        /* =====================================================
           IMAGE CONTAINER
        ====================================================== */

        .card-img-wrap {
          position: relative;
          width: 100%;
          height: 270px;

          overflow: hidden;

          background-color: #0c2340;

          box-shadow:
            0 6px 20px
            rgba(
              0,
              0,
              0,
              0.06
            );

          border-radius: 4px;
        }

        /* =====================================================
           IMAGE
        ====================================================== */

        .card-img-wrap :global(.card-img) {
          object-fit: cover;

          /*
           * Helps prevent visual layout issues while
           * the image is being decoded.
           */
          width: 100%;
          height: 100%;
        }

        /* =====================================================
           THEME TINT
        ====================================================== */

        .card-theme-tint {
          position: absolute;
          inset: 0;

          background:
            rgba(
              12,
              35,
              64,
              0.12
            );

          mix-blend-mode: saturation;

          transition:
            background 0.35s ease,
            opacity 0.35s ease;

          z-index: 1;

          pointer-events: none;
        }

        /* =====================================================
           LABEL
        ====================================================== */

        .card-label {
          position: absolute;

          bottom: 0;
          left: 50%;

          transform:
            translate(
              -50%,
              50%
            );

          width: 86%;

          background: #ffffff;

          padding: 18px 12px;

          text-align: center;

          box-shadow:
            0 10px 25px
            rgba(
              0,
              0,
              0,
              0.08
            );

          transition:
            background 0.35s
              cubic-bezier(
                0.25,
                0.46,
                0.45,
                0.94
              ),
            box-shadow 0.35s ease;

          z-index: 3;

          backface-visibility: hidden;
        }

        /* =====================================================
           TITLE
        ====================================================== */

        .card-title {
          font-size: 17px;
          font-weight: 700;

          color: #0c2340;

          margin: 0;

          white-space: nowrap;

          letter-spacing: -0.01em;

          transition:
            color 0.3s ease;
        }

        /* =====================================================
           REDUCE MOTION
        ====================================================== */

        @media (prefers-reduced-motion: reduce) {
          .process-header,
          .process-card,
          .card-label,
          .card-theme-tint {
            transition: none;
          }

          .process-header {
            opacity: 1;
            transform: none;
          }

          .process-card {
            opacity: 1;
            transform: none;
          }

          .process-card:hover,
          .process-card.active {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}