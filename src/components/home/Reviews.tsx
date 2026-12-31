'use client'

import { useRef } from 'react'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import s from './home.module.css'

const reviews = [
  { name: 'Antony Marcelin', route: 'Chennai to Bangalore', text: 'Really they are doing well, promptly without delay and safely. The team was so professional and handled everything with great care. Highly recommended!' },
  { name: 'Rajesh Kumar', route: 'Chennai to Bangalore', text: 'Aaditya Packers & Movers did an outstanding job! Every item was packed with great care and delivered on time. Highly recommend their service to everyone.' },
  { name: 'Priya Sharma', route: 'Chennai to Hyderabad', text: 'Very professional team. They handled all my furniture and fragile items perfectly. Zero damage, zero stress. Will definitely use again!' },
  { name: 'Suresh Babu', route: 'Anna Nagar, Chennai', text: 'Excellent service at a very reasonable price. The crew was punctual, polite and worked very efficiently. Truly a trustworthy company.' },
  { name: 'Meena Devi', route: 'Chennai to Kerala', text: 'I was worried about shifting my household items to Kerala but Aaditya Packers made it so easy. Everything arrived safely. Thank you so much!' },
  { name: 'Kavitha Rajan', route: 'Chennai to Coimbatore', text: 'Booked for office shifting. The entire process was smooth from survey to delivery. Very experienced and friendly staff. Highly satisfied!' },
]

export default function Reviews() {
  const row = useRef<HTMLUListElement>(null)
  const move = (dir: number) => {
    const el = row.current
    const card = el?.querySelector('li')
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: 'smooth' })
  }

  return (
    <section className={s.reviews} aria-labelledby="reviews-title">
      <header>
        <h2 id="reviews-title">What our customers say</h2>
        <div>
          <button type="button" onClick={() => move(-1)} aria-label="Previous reviews"><ArrowLeft size={22} /></button>
          <button type="button" onClick={() => move(1)} aria-label="More reviews"><ArrowRight size={22} /></button>
        </div>
      </header>
      <ul ref={row} tabIndex={0} aria-label="Customer reviews">
        {reviews.map((r) => (
          <li key={r.name}>
            <span className={s.stars} role="img" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={18} fill="currentColor" aria-hidden="true" />)}
            </span>
            <blockquote>{r.text}</blockquote>
            <p><strong>{r.name}</strong>{r.route}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
