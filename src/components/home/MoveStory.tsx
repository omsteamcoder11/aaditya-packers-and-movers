'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { Box, Fridge, Palm, Plant, Sofa, Television, Truck } from './art'
import s from './home.module.css'

// `at` is the scroll position a step button jumps to.
const steps = [
  { title: 'You place the order', text: 'Tell us what you are moving and where. Our lorry comes to your door on the day you choose.', at: 0.17 },
  { title: 'We pack every item', text: 'High-quality materials go around your furniture, appliances and fragile things before anything is lifted.', at: 0.37 },
  { title: 'We load and drive', text: 'Trained hands load the lorry, and a well-maintained vehicle carries it across four states.', at: 0.64 },
  { title: 'Delivered on time', text: 'We unload at the new address and set your things down safely, right on schedule.', at: 1 },
]
const stepAt = (v: number) => (v < 0.2 ? 0 : v < 0.4 ? 1 : v < 0.79 ? 2 : 3)

const H = 400 // scene height in drawing units
const FLOOR = 318
const TRIP = 2700 // distance between the two homes
const states = ['Tamil Nadu', 'Karnataka', 'Andhra Pradesh', 'Kerala']

const goods: { x: number; art: ReactNode }[] = [
  { x: 62, art: <Fridge /> },
  { x: 136, art: <Sofa /> },
  { x: 288, art: <Television /> },
  { x: 402, art: <Plant /> },
]

type Piece = { p: MotionValue<number>; i: number; side: 'old' | 'new' }

function Good({ p, i, side }: Piece) {
  const a = side === 'old' ? 0.22 + i * 0.03 : 0.89 + i * 0.02
  const scale = useTransform(p, [a, a + 0.04], side === 'old' ? [1, 0] : [0, 1])
  return (
    <g transform={`translate(${goods[i].x} ${FLOOR})`}>
      <motion.g style={{ scale, originX: 0.5, originY: 1 }}>{goods[i].art}</motion.g>
    </g>
  )
}

/** A carton that pops up where an item stood and hops into the lorry, or the reverse at the new home. */
function Carton({ p, i, side }: Piece) {
  const old = side === 'old'
  const from = goods[i].x
  const jump = 520 - from
  const pop = old ? 0.24 + i * 0.03 : 0.89 + i * 0.02
  const hop = old ? 0.38 + (3 - i) * 0.025 : 0.8 + i * 0.015 // nearest the lorry goes first
  const scale = useTransform(p, [pop, pop + 0.035], old ? [0, 1] : [1, 0])
  const x = useTransform(p, [hop, hop + 0.05], old ? [0, jump] : [jump, 0])
  const y = useTransform(p, [hop, hop + 0.025, hop + 0.05], old ? [0, -90, -20] : [-20, -90, 0])
  // Out of sight once the lorry has left, or until it has parked.
  const opacity = useTransform(p, (v) => ((old ? v < 0.508 : v > 0.792) ? 1 : 0))
  return (
    <motion.g style={{ x, y, opacity }}>
      <g transform={`translate(${from} ${FLOOR})`}>
        <motion.g style={{ scale, originX: 0.5, originY: 1 }}><Box s={1.15} /></motion.g>
      </g>
    </motion.g>
  )
}

function House({ wall, trim, room }: { wall: string; trim: string; room: string }) {
  return (
    <g>
      {/* rooftop water tank and parapet */}
      <path d="M350 96v-34q0-8 8-8h44q8 0 8 8v34z" fill="#23244a" />
      <path d="M350 72h60M350 82h60" stroke="#3c3e70" strokeWidth="3" />
      <rect x="28" y="96" width="444" height="22" fill={trim} />
      <rect x="40" y="118" width="420" height={FLOOR - 106} fill={wall} />
      {/* the room, front wall removed */}
      <rect x="54" y="132" width="392" height={FLOOR - 132} fill={room} />
      <path d="M54 132h392v16H54z" opacity=".07" />
      <rect x="54" y={FLOOR} width="392" height="12" fill="#a8743f" />
      <rect x="176" y="158" width="74" height="62" fill="#fff" />
      <path d="M182 164h28v50h-28zM216 164h28v50h-28z" fill="#8fc7ee" />
      <path d="M182 164h28l-28 34zM216 164h28l-28 34z" fill="#c9e6fa" />
      <path d="M340 132v24" stroke="#23244a" strokeWidth="2" />
      <path d="M326 170q0-15 14-15t14 15z" fill="#cc0000" />
    </g>
  )
}

function Sign({ x, name }: { x: number; name: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M20 140v186M210 140v186" stroke="#77809a" strokeWidth="7" />
      <rect x="0" y="64" width="230" height="84" rx="7" fill="#0b6b3a" />
      <rect x="6" y="70" width="218" height="72" rx="4" fill="none" stroke="#fff" strokeWidth="2.5" />
      <text x="115" y="115" textAnchor="middle" fontSize="25" fontWeight="700" fill="#fff">{name}</text>
    </g>
  )
}

const ramp = (v: number, from: number, to: number) => Math.min(1, Math.max(0, (v - from) / (to - from)))

export default function MoveStory() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [[vis, tall], setView] = useState([1000, H]) // drawing units that fit across and down the stage
  const [step, setStep] = useState(0)
  const calm = useReducedMotion()

  useEffect(() => {
    const el = stage.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      if (!el.clientHeight) return
      const ratio = el.clientWidth / el.clientHeight
      const across = Math.max(500, H * ratio) // a whole house always fits; tall screens get more sky
      setView([across, across / ratio])
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.0005 })
  // With reduced motion the scene switches between four still pictures instead of moving.
  const still = useTransform(scrollYProgress, (v) => [0.18, 0.37, 0.64, 1][stepAt(v)])
  const p = calm ? still : smooth

  useMotionValueEvent(scrollYProgress, 'change', (v) => setStep(stepAt(v)))

  const truck = useTransform(p, [0, 0.16, 0.51, 0.79], [-1150, 0, 0, TRIP])
  const wheel = useTransform(truck, (x) => (x / (25 * 0.86)) * (180 / Math.PI))
  // Narrow screens see only part of the scene, so the camera also slides from the house to the lorry and back.
  const spare = Math.max(0, 960 - vis)
  const lead = Math.max(0, vis - 960) / 2
  const camera = useTransform(
    p,
    (v) => lead - ramp(v, 0.51, 0.79) * TRIP - (ramp(v, 0.4, 0.5) - ramp(v, 0.79, 0.86)) * spare
  )
  const hills = useTransform(camera, (x) => x * 0.25)
  const sky = useTransform(p, [0.5, 0.95], ['#cfe9fb', '#ffdca8'])

  const goTo = (at: number) => {
    const el = section.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + at * (el.offsetHeight - window.innerHeight), behavior: calm ? 'auto' : 'smooth' })
  }

  return (
    <section ref={section} className={s.story} aria-labelledby="story-title">
      <motion.div className={s.sticky} style={{ backgroundColor: sky }}>
        <div className={s.storyCopy}>
          <h2 id="story-title">We make your move easy</h2>
          <ol>
            {steps.map((x, i) => (
              <li key={x.title} data-on={i === step}>
                <button type="button" onClick={() => goTo(x.at)} aria-current={i === step ? 'step' : undefined}>
                  <span>{x.title}</span>
                </button>
                <p><strong aria-hidden="true">{x.title}</strong>{x.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div ref={stage} className={s.stage}>
          <svg viewBox={`0 ${H - tall} ${vis} ${tall}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <motion.g style={{ x: hills }}>
              {[-600, 200, 1000, 1800].map((x) => (
                <path
                  key={x}
                  transform={`translate(${x} 0)`}
                  d={`M0 ${FLOOR + 9}C140 190 240 190 360 262 470 170 640 170 800 ${FLOOR + 9}z`}
                  fill="#1a1a6e"
                  opacity=".12"
                />
              ))}
            </motion.g>
            <rect x="-10" y={FLOOR + 8} width={vis + 20} height="100" fill="#2a2b57" />
            <rect x="-10" y={FLOOR + 8} width={vis + 20} height="8" fill="#e9edf5" />
            <motion.g style={{ x: camera }}>
              <path d={`M-1200 388H${TRIP + 3000}`} stroke="#fff" strokeWidth="5" strokeDasharray="46 38" />
              {[-420, -120, 620, 860, 1300, 1720, 2160, 2560, 3380, 3700].map((x, i) => (
                <g key={x} transform={`translate(${x} ${FLOOR + 8}) scale(${i % 2 ? 1.25 : 1})`}><Palm /></g>
              ))}
              {states.map((name, i) => <Sign key={name} x={1010 + i * 400} name={name} />)}
              <House wall="#f7f9fc" trim="#cc0000" room="#e4ecfa" />
              {goods.map((_, i) => <Good key={i} p={p} i={i} side="old" />)}
              {goods.map((_, i) => <Carton key={i} p={p} i={i} side="old" />)}
              <g transform={`translate(${TRIP} 0)`}>
                <House wall="#fff3d6" trim="#1a1a6e" room="#fffaf0" />
                {goods.map((_, i) => <Good key={i} p={p} i={i} side="new" />)}
                {goods.map((_, i) => <Carton key={i} p={p} i={i} side="new" />)}
              </g>
              <motion.g style={{ x: truck }}>
                <g transform="translate(496 190) scale(.86)">
                  <ellipse cx="256" cy="214" rx="250" ry="6" fill="#15162f" />
                  <Truck spin={(hub) => <motion.g style={{ rotate: wheel }}>{hub}</motion.g>} />
                </g>
              </motion.g>
            </motion.g>
          </svg>
        </div>
      </motion.div>
    </section>
  )
}
