import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

type Props = {
  image: string
  tag: string
  title: string
  accent: string
  text: string
  /** Name of this page in the path bar. */
  crumb: string
  /** Pages between Home and this one. */
  parent?: { name: string; href: string }
}

/** The one banner used by every page except Home: same height and layout, only the content changes. */
export default function PageHero({ image, tag, title, accent, text, crumb, parent }: Props) {
  const trail = [{ name: 'Home', href: '/' }, ...(parent ? [parent] : [])]
  return (
    <section>
      <div className="relative isolate flex h-[380px] items-start overflow-hidden bg-[#2b2b2b] pt-16 md:h-[440px] md:items-center md:pt-0">
        <Image src={image} alt="" fill preload sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-black/60" />
        <div className="wrap text-center">
          <span className="tag">{tag}</span>
          <h1 className="title-hero mx-auto mt-5">
            {title} <span className="text-[var(--red-on-dark)]">{accent}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white md:text-lg">{text}</p>
        </div>
      </div>
      <nav aria-label="Breadcrumb" className="bg-[var(--navy)]">
        <ol className="wrap flex h-11 items-center gap-1.5 whitespace-nowrap text-sm sm:gap-2 sm:text-[15px] text-white/85">
          {trail.map((t) => (
            <li key={t.href} className="flex items-center gap-1.5 sm:gap-2">
              <Link href={t.href} className="flex min-h-11 items-center hover:text-white hover:underline">{t.name}</Link>
              <ChevronRight size={16} className="text-[var(--red-on-dark)]" aria-hidden="true" />
            </li>
          ))}
          <li aria-current="page" className="min-w-0 truncate font-bold text-white">{crumb}</li>
        </ol>
      </nav>
    </section>
  )
}
