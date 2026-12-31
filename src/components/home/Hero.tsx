import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { Box, Fridge, Palm, Plant, Sofa, Television, Truck } from './art'
import s from './home.module.css'

function Skyline() {
  return (
    <g>
      {/* temple gopuram, flats, houses, palms */}
      <path d="M70 0V-60h20l8-44h12l8-40h12l8-38h12l6-26h28l6 26h12l8 38h12l8 40h12l8 44h20V0z" />
      <path d="M340 0v-150h90V0zM430 0v-210h70V0z" />
      <path d="M560 0v-96h150V0zM590-96v-26h34v26z" />
      <g transform="translate(770 0)"><Palm fill="currentColor" trunk="currentColor" /></g>
      <path d="M850 0v-180h110V0zM960 0v-120h90V0z" />
      <g transform="translate(1110 0) scale(.8)"><Palm fill="currentColor" trunk="currentColor" /></g>
    </g>
  )
}

export default function Hero() {
  return (
    <section className={s.hero}>
      <svg className={s.town} viewBox="0 0 2400 260" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
        <g className={s.townLoop} fill="currentColor">
          {[0, 1200, 2400].map((x) => (
            <g key={x} transform={`translate(${x} 260)`}><Skyline /></g>
          ))}
        </g>
      </svg>
      <div className={s.road} aria-hidden="true"><i /></div>

      <div className={s.heroCopy}>
        <h1>Your whole home, moved with care</h1>
        <p>
          Packing, loading, transport and unpacking for homes and offices across Tamil Nadu, Kerala,
          Karnataka and Andhra Pradesh. Open 24x7.
        </p>
        <div className={s.actions}>
          <Link href="/contact#quote-form" className={s.btnWhite}>
            Get a free quote <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a href="tel:+918248526556" className={s.btnLine}>
            <Phone size={18} aria-hidden="true" /> +91 82485 26556
          </a>
        </div>
      </div>

      <svg
        className={s.lorry}
        viewBox="-10 -50 540 268"
        role="img"
        aria-label="An Aaditya lorry carrying a sofa, fridge, television and boxes"
      >
        <ellipse cx="256" cy="212" rx="250" ry="6" fill="#0b0b3a" />
        <g className={s.chassis}>
          <Truck open spin={(hub) => <g className={s.spin}>{hub}</g>}>
            <g transform="translate(20 114)"><g className={s.cargo}><Fridge /></g></g>
            <g transform="translate(90 114)"><g className={s.cargo}><Box s={1.1} /></g></g>
            <g transform="translate(97 59)"><g className={s.cargo}><Box s={0.85} /></g></g>
            <g transform="translate(182 54)"><g className={s.cargo}><Television /></g></g>
            <g transform="translate(164 114)"><g className={s.cargo}><Sofa /></g></g>
            <g transform="translate(306 114)"><g className={s.cargo}><Plant /></g></g>
          </Truck>
        </g>
      </svg>
    </section>
  )
}
