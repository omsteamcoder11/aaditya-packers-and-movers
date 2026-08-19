"use client";

import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    name: "Antony Marcelin",
    location: "Chennai to Bangalore",
    review: "Really they are doing well, promptly without delay and safely. The team was so professional and handled everything with great care. Highly recommended!",
    rating: 5,
    initial: "A",
  },
  {
    name: "Rajesh Kumar",
    location: "Chennai to Bangalore",
    review: "Aaditya Packers & Movers did an outstanding job! Every item was packed with great care and delivered on time. Highly recommend their service to everyone.",
    rating: 5,
    initial: "R",
  },
  {
    name: "Priya Sharma",
    location: "Chennai to Hyderabad",
    review: "Very professional team. They handled all my furniture and fragile items perfectly. Zero damage, zero stress. Will definitely use again!",
    rating: 5,
    initial: "P",
  },
  {
    name: "Suresh Babu",
    location: "Anna Nagar, Chennai",
    review: "Excellent service at a very reasonable price. The crew was punctual, polite and worked very efficiently. Truly a trustworthy company.",
    rating: 5,
    initial: "S",
  },
  {
    name: "Meena Devi",
    location: "Chennai to Kerala",
    review: "I was worried about shifting my household items to Kerala but Aaditya Packers made it so easy. Everything arrived safely. Thank you so much!",
    rating: 5,
    initial: "M",
  },
  {
    name: "Kavitha Rajan",
    location: "Chennai to Coimbatore",
    review: "Booked for office shifting. The entire process was smooth from survey to delivery. Very experienced and friendly staff. Highly satisfied!",
    rating: 5,
    initial: "K",
  },
];

function useInView(ref: React.RefObject<HTMLElement>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.1 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef as React.RefObject<HTMLElement>);
  const [active, setActive] = useState(0);
  const total = testimonials.length;

  const prev = () => setActive((p) => (p === 0 ? total - 1 : p - 1));
  const next = () => setActive((p) => (p === total - 1 ? 0 : p + 1));

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevIndex = (active - 1 + total) % total;
  const nextIndex = (active + 1) % total;

  return (
    <section ref={sectionRef} className="testi-section">

      <div className="bg-circle-1" />
      <div className="bg-circle-2" />

      <div className={`testi-inner ${inView ? "visible" : ""}`}>

        {/* Header */}
        <div className="testi-header">
          <span className="testi-badge">Testimonials</span>
          <h2 className="testi-heading">
            What Our <span className="accent">Customers Say</span>
          </h2>
          <p className="testi-sub">
            Trusted by thousands of families and businesses across
            Tamilnadu, Kerala, Karnataka & Andhra.
          </p>
          <div className="header-bar" />
        </div>

        {/* Main card */}
        <div className="testi-card">
          <div className="card-strip" />
          <div className="big-quote">"</div>

          {/* Avatar row */}
          <div className="avatar-row">
            <div className="avatar side-avatar" onClick={prev} title="Previous">
              {testimonials[prevIndex].initial}
            </div>
            <div className="avatar-main-wrap">
              <div className="avatar-main" key={active}>
                {testimonials[active].initial}
              </div>
              <div className="avatar-ring" />
            </div>
            <div className="avatar side-avatar" onClick={next} title="Next">
              {testimonials[nextIndex].initial}
            </div>
          </div>

          {/* Review */}
          <div className="review-content" key={active}>
            <div className="stars-row">
              {Array.from({ length: testimonials[active].rating }).map((_, s) => (
                <span key={s} className="star">★</span>
              ))}
            </div>
            <h3 className="client-name">{testimonials[active].name}</h3>
            <p className="client-location">
              <span className="loc-icon">📍</span>
              {testimonials[active].location}
            </p>
            <p className="review-text">"{testimonials[active].review}"</p>
          </div>

          {/* Controls */}
          <div className="controls-row">
            <button className="ctrl-btn" onClick={prev} aria-label="Previous">&#8592;</button>
            <div className="dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`dot ${i === active ? "dot--active" : ""}`}
                  aria-label={`Review ${i + 1}`}
                />
              ))}
            </div>
            <button className="ctrl-btn" onClick={next} aria-label="Next">&#8594;</button>
          </div>
        </div>

        {/* Trust badges */}
        <div className="trust-row">
          <div className="trust-item">
            <span className="trust-num">500+</span>
            <span className="trust-label">Happy Customers</span>
          </div>
          <div className="trust-divider" />
          <div className="trust-item">
            <span className="trust-num">4.9★</span>
            <span className="trust-label">Average Rating</span>
          </div>
          <div className="trust-divider" />
          <div className="trust-item">
            <span className="trust-num">10+</span>
            <span className="trust-label">Years Experience</span>
          </div>
          <div className="trust-divider" />
          <div className="trust-item">
            <span className="trust-num">4</span>
            <span className="trust-label">States Covered</span>
          </div>
        </div>

      </div>

      <style jsx>{`

        .testi-section {
          padding: 80px 24px 90px;
          background: #f0f4ff;
          font-family: 'Segoe UI', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .bg-circle-1 {
          position: absolute;
          top: -120px;
          left: -120px;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: rgba(204, 0, 0, 0.06);
          pointer-events: none;
        }
        .bg-circle-2 {
          position: absolute;
          bottom: -100px;
          right: -100px;
          width: 360px;
          height: 360px;
          border-radius: 50%;
          background: rgba(26, 26, 110, 0.06);
          pointer-events: none;
        }

        .testi-inner {
          max-width: 700px;
          margin: 0 auto;
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.7s ease, transform 0.7s ease;
          position: relative;
        }
        .testi-inner.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Header */
        .testi-header {
          text-align: center;
          margin-bottom: 36px;
        }
        .testi-badge {
          display: inline-block;
          background: #CC0000;
          color: #fff;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          padding: 4px 14px;
          border-radius: 2px;
          margin-bottom: 14px;
        }
        .testi-heading {
          font-size: clamp(24px, 3.5vw, 36px);
          font-weight: 800;
          color: #1a1a6e;
          margin: 0 0 10px;
          line-height: 1.2;
        }
        .testi-heading .accent {
          color: #CC0000;
        }
        .testi-sub {
          font-size: 14px;
          color: #555;
          margin: 0 0 14px;
          line-height: 1.65;
        }
        .header-bar {
          width: 60px;
          height: 3px;
          background: linear-gradient(90deg, #CC0000, #1a1a6e);
          border-radius: 2px;
          margin: 0 auto;
        }

        /* Card */
        .testi-card {
          background: #ffffff;
          border-radius: 16px;
          padding: 36px 32px 28px;
          border: 1px solid #dde3f5;
          box-shadow: 0 8px 32px rgba(26, 26, 110, 0.08);
          position: relative;
          overflow: hidden;
          margin-bottom: 28px;
        }
        .card-strip {
          position: absolute;
          top: 0;
          left: 0;
          width: 5px;
          height: 100%;
          background: linear-gradient(180deg, #CC0000, #1a1a6e);
          border-radius: 16px 0 0 16px;
        }
        .big-quote {
          position: absolute;
          top: 10px;
          right: 24px;
          font-size: 100px;
          font-family: Georgia, serif;
          color: #CC0000;
          opacity: 0.07;
          line-height: 1;
          font-weight: 900;
          pointer-events: none;
        }

        /* Avatars */
        .avatar-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          margin-bottom: 24px;
        }
        .avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 14px;
          user-select: none;
        }
        .side-avatar {
          background: #eef0fa;
          color: #1a1a6e;
          border: 1px solid #dde3f5;
          cursor: pointer;
          opacity: 0.6;
          transition: opacity 0.25s, background 0.25s;
        }
        .side-avatar:hover {
          opacity: 1;
          background: #dde3f5;
        }
        .avatar-main-wrap {
          position: relative;
          width: 68px;
          height: 68px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        @keyframes avatarPop {
          from { transform: scale(0.8); opacity: 0; }
          to   { transform: scale(1);   opacity: 1; }
        }
        .avatar-main {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: #CC0000;
          color: #ffffff;
          font-size: 22px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          z-index: 2;
          animation: avatarPop 0.35s ease both;
        }
        @keyframes ringPulse {
          0%   { transform: scale(1);   opacity: 0.5; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        .avatar-ring {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 2px solid #CC0000;
          animation: ringPulse 2s ease-out infinite;
          z-index: 1;
        }

        /* Review */
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .review-content {
          text-align: center;
          animation: fadeSlideUp 0.4s ease both;
        }
        .stars-row { margin-bottom: 10px; }
        .star { color: #f59e0b; font-size: 18px; margin: 0 1px; }
        .client-name {
          font-size: 18px;
          font-weight: 800;
          color: #1a1a6e;
          margin: 0 0 4px;
        }
        .client-location {
          font-size: 13px;
          color: #666;
          margin: 0 0 18px;
        }
        .loc-icon { margin-right: 4px; }
        .review-text {
          font-size: 15px;
          color: #334155;
          line-height: 1.75;
          font-style: italic;
          margin: 0;
          min-height: 72px;
        }

        /* Controls */
        .controls-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-top: 26px;
          padding-top: 20px;
          border-top: 1px solid #eef0fa;
        }
        .ctrl-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 2px solid #CC0000;
          background: transparent;
          color: #CC0000;
          font-size: 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.25s, color 0.25s, transform 0.2s;
        }
        .ctrl-btn:hover {
          background: #CC0000;
          color: #ffffff;
          transform: scale(1.08);
        }
        .dots { display: flex; gap: 7px; align-items: center; }
        .dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #c5cce8;
          border: none;
          cursor: pointer;
          padding: 0;
          transition: background 0.3s, width 0.3s, border-radius 0.3s;
        }
        .dot--active {
          background: #CC0000;
          width: 22px;
          border-radius: 4px;
        }

        /* Trust badges */
        .trust-row {
          display: flex;
          align-items: center;
          justify-content: center;
          background: #1a1a6e;
          border-radius: 12px;
          overflow: hidden;
        }
        .trust-item {
          flex: 1;
          padding: 18px 12px;
          text-align: center;
          transition: background 0.25s;
        }
        .trust-item:hover { background: rgba(204, 0, 0, 0.15); }
        .trust-num {
          display: block;
          font-size: 22px;
          font-weight: 800;
          color: #CC0000;
          line-height: 1;
          margin-bottom: 4px;
        }
        .trust-label {
          display: block;
          font-size: 11px;
          color: rgba(255,255,255,0.75);
          font-weight: 500;
          letter-spacing: 0.03em;
        }
        .trust-divider {
          width: 1px;
          height: 40px;
          background: rgba(255,255,255,0.15);
          flex-shrink: 0;
        }

        /* Mobile */
        @media (max-width: 600px) {
          .testi-section { padding: 50px 16px 60px; }
          .testi-card { padding: 24px 18px 20px; }
          .side-avatar { display: none; }
          .trust-row { flex-wrap: wrap; border-radius: 10px; }
          .trust-item { min-width: 50%; }
          .trust-divider { display: none; }
          .review-text { font-size: 14px; min-height: 90px; }
          .client-name { font-size: 16px; }
          .big-quote { font-size: 70px; }
        }

        @media (max-width: 380px) {
          .testi-heading { font-size: 20px; }
          .trust-item { min-width: 100%; }
        }
      `}</style>
    </section>
  );
}
