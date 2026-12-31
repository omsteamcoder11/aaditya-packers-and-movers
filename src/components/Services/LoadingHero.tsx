import PageHero from '@/components/ui/PageHero'

export default function LoadingHero() {
  return (
    <PageHero
      image="/images/loading-hero.webp"
      tag="Our Services"
      title="Loading &"
      accent="Unloading"
      text="Trained professionals handle your goods with utmost care during loading and unloading."
      crumb="Loading & Unloading"
      parent={{ name: "Services", href: "/services" }}
    />
  )
}
