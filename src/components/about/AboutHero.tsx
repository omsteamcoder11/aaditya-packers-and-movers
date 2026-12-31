import Image from 'next/image'

const facts = ['Registered Since 2006', 'GST Certified', 'Open 24x7', '4 States Served']

export default function AboutHero() {
  return (
    <section className="relative isolate flex min-h-[460px] items-center overflow-hidden bg-[#2b2b2b] py-20 md:min-h-[540px]">
      <Image src="/images/about-hero.webp" alt="" fill preload sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/60" />
      <div className="wrap text-center">
        <span className="tag">Who We Are</span>
        <h1 className="title-hero mx-auto mt-5 max-w-4xl">About Aaditya Packers &amp; Movers</h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white md:text-lg">
          Trusted packers and movers serving Tamil Nadu, Kerala, Karnataka &amp; Andhra Pradesh. We make moving easy,
          safe, and stress-free since 2006.
        </p>
        <ul className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-4">
          {facts.map((f) => (
            <li key={f} className="flex min-h-11 items-center justify-center rounded-lg border border-white/50 bg-black/40 px-2 text-sm font-semibold text-white">
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
