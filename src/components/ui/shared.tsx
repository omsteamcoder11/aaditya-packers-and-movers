import type { ReactNode } from 'react'
import { Phone } from 'lucide-react'

export const phones = ['8248526556', '9787623468', '9176360162']
export const showPhone = (n: string) => `+91 ${n.slice(0, 5)} ${n.slice(5)}`

export function SectionHead({ tag, title, text, dark }: { tag: string; title: ReactNode; text?: string; dark?: boolean }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
      <span className="tag">{tag}</span>
      <h2 className={`title mt-5 ${dark ? '!text-white' : ''}`}>{title}</h2>
      {text && <p className={`mx-auto mt-4 max-w-xl text-base md:text-lg ${dark ? 'text-white/90' : 'text-[var(--body-text)]'}`}>{text}</p>}
    </div>
  )
}

/** The three office numbers as equal buttons: stacked on phones, one row from tablets up. */
export function PhoneButtons({ className = 'btn-white', stack }: { className?: string; stack?: boolean }) {
  return (
    <div className={stack ? 'grid gap-3' : 'mx-auto grid max-w-2xl gap-3 sm:grid-cols-3'}>
      {phones.map((n) => (
        <a key={n} href={`tel:+91${n}`} className={`btn ${className} !px-3`}>
          <Phone size={17} aria-hidden="true" />
          {showPhone(n)}
        </a>
      ))}
    </div>
  )
}

export function CallPanel({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-[14px] bg-[var(--red)] px-5 py-10 text-center text-white md:py-12">
      <h2 className="title !text-white !text-[clamp(24px,2.8vw,34px)]">{title}</h2>
      <p className="mb-7 mt-3 text-base md:text-lg">{text}</p>
      <PhoneButtons />
    </div>
  )
}
