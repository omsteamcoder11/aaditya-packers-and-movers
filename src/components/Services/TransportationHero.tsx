import PageHero from '@/components/ui/PageHero'

export default function TransportationHero() {
  return (
    <PageHero
      image="/images/transportation-hero.webp"
      tag="Our Services"
      title="Transportation"
      accent="Service"
      text="Timely and secure delivery through well-maintained vehicles across all locations in South India."
      crumb="Transportation"
      parent={{ name: "Services", href: "/services" }}
    />
  )
}
