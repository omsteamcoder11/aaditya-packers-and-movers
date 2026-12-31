import PageHero from '@/components/ui/PageHero'

export default function ShiftingHero() {
  return (
    <PageHero
      image="/images/shifiting3.webp"
      tag="Our Services"
      title="Household & Office"
      accent="Shifting"
      text="Reliable relocation services for homes, offices and commercial spaces — local and long-distance."
      crumb="Household & Office Shifting"
      parent={{ name: "Services", href: "/services" }}
    />
  )
}
