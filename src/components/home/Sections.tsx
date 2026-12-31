import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Clock, Phone, Shield, ThumbsUp, Users } from 'lucide-react'
import s from './home.module.css'

const services = [
  { title: 'Packing & unpacking', text: 'High-quality packing materials keep your belongings safe in handling and on the road.', img: '/images/packing3.webp', alt: 'An armchair wrapped in protective film', href: '/services/packing' },
  { title: 'Loading & unloading', text: 'Trained professionals lift, load and unload your goods with the utmost care.', img: '/images/loading-hero.webp', alt: 'A worker loading a large carton into a lorry', href: '/services/loading' },
  { title: 'Transportation', text: 'Timely, secure delivery in well-maintained vehicles across all locations.', img: '/images/transportation-hero.webp', alt: 'A red lorry on the highway', href: '/services/transportation' },
  { title: 'Household & office shifting', text: 'Local and long-distance relocation for homes, offices and commercial spaces.', img: '/images/packers1.webp', alt: 'A team packing up a living room', href: '/services/shifting' },
]

export function Services() {
  return (
    <section className={s.services} aria-labelledby="services-title">
      <h2 id="services-title">Hire us for one part of the move, or all of it</h2>
      <div className={s.doors}>
        {services.map((x) => (
          <Link key={x.href} href={x.href} className={s.door}>
            <Image src={x.img} alt={x.alt} fill sizes="(max-width: 860px) 100vw, 50vw" />
            <span className={s.doorText}>
              <strong>{x.title}</strong>
              <span>{x.text}</span>
            </span>
            <span className={s.doorGo}><ArrowRight size={20} aria-hidden="true" /></span>
          </Link>
        ))}
      </div>
    </section>
  )
}

const stats = [
  ['15+', 'years of experience'],
  ['1000+', 'happy customers'],
  ['4', 'branch offices'],
  ['24x7', 'always open'],
]

export function About() {
  return (
    <section className={s.about} aria-labelledby="about-title">
      <div>
        <h2 id="about-title">A Chennai team with over 15 years on the road</h2>
        <p>
          Aaditya Packers &amp; Movers is a trusted relocation company serving Tamil Nadu, Kerala, Karnataka
          and Andhra Pradesh. We provide safe, reliable and timely moving services for households, offices
          and businesses of all sizes.
        </p>
        <Link href="/about">Read our story <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
      <dl>
        {stats.map(([n, label]) => (
          <div key={label}><dt>{label}</dt><dd>{n}</dd></div>
        ))}
      </dl>
    </section>
  )
}

const reasons = [
  { icon: Shield, title: 'Safe and secure', text: 'Your belongings are packed and transported with maximum safety and care.' },
  { icon: Users, title: 'Experienced team', text: 'Trained professionals handle every move with expertise and dedication.' },
  { icon: Clock, title: 'On-time delivery', text: 'We respect your time and make deliveries right on schedule.' },
  { icon: ThumbsUp, title: 'Customers first', text: 'We go above and beyond so every customer is happy with our service.' },
]

export function Reasons() {
  return (
    <section className={s.reasons} aria-labelledby="reasons-title">
      <h2 id="reasons-title">Handled as if it were our own</h2>
      <ul>
        {reasons.map((x) => (
          <li key={x.title}>
            <x.icon size={44} strokeWidth={1.75} aria-hidden="true" />
            <h3>{x.title}</h3>
            <p>{x.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

const phones = ['82485 26556', '97876 23468', '91763 60162']

export function CallUs() {
  return (
    <section className={s.call} aria-labelledby="call-title">
      <h2 id="call-title">Ready to move? Call us any time, day or night</h2>
      <div className={s.numbers}>
        {phones.map((n) => (
          <a key={n} href={`tel:+91${n.replace(' ', '')}`}><Phone size={22} aria-hidden="true" /> +91 {n}</a>
        ))}
      </div>
      <Link href="/contact#quote-form" className={s.btnWhite}>
        Get a free quote <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </section>
  )
}
