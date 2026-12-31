import PageHero from '@/components/ui/PageHero'

export default function PackingHero() {
  return (
    <PageHero
      image="/images/packing-hero.webp"
      tag="Our Services"
      title="Packing &"
      accent="Unpacking"
      text="Professional packing solutions ensuring safe handling of your belongings at every step."
      crumb="Packing & Unpacking"
      parent={{ name: "Services", href: "/services" }}
    />
  )
}
