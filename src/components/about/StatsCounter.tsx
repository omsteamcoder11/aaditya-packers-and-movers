import { Map, Phone, Smile, Trophy } from 'lucide-react'
import { SectionHead } from '@/components/ui/shared'

const stats = [
  { label: 'Years Experience', value: '15+', Icon: Trophy },
  { label: 'Happy Customers', value: '5000+', Icon: Smile },
  { label: 'States Served', value: '4', Icon: Map },
  { label: 'Always Available', value: '24x7', Icon: Phone },
]

export default function StatsCounter() {
  return (
    <section className="section on-navy bg-[var(--navy)]">
      <div className="wrap">
        <SectionHead dark tag="Our Numbers" title={<>Our <span className="text-[var(--red-on-dark)]">Achievements</span> In Numbers</>} />
        <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
          {stats.map(({ label, value, Icon }) => (
            <li key={label} className="flex flex-col items-center rounded-[14px] border border-white/20 bg-white/10 px-2 py-7 text-center text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/15">
              <Icon size={28} className="text-[var(--red-on-dark)]" aria-hidden="true" />
              <strong className="mt-4 text-3xl font-extrabold leading-none md:text-[42px]">{value}</strong>
              <span className="mt-3 text-sm leading-tight text-white/90 md:text-base">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
