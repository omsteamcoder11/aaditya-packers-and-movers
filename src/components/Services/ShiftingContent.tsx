import { ServiceContent } from './ServiceLayout'

export default function ShiftingContent() {
  return (
    <ServiceContent
      href="/services/shifting"
      photos={[
        { src: "/images/shifiting3.webp", alt: "Household Shifting" },
        { src: "/images/shifiting4.webp", alt: "Office Shifting" },
      ]}
      title="Household & Office"
      accent="Shifting"
      paragraphs={[
        "At Aaditya Packers & Movers, we provide complete relocation solutions for homes, offices and commercial spaces. Our dedicated team handles every aspect of your move from start to finish with zero hassle.",
        "Whether you are moving locally within the city or relocating across states, our experienced team ensures your belongings are shifted safely, efficiently and on time.",
      ]}
      features={[
        "Complete home and office relocation solutions",
        "Furniture disassembly and reassembly at new location",
        "Handles both local and long-distance shifting",
        "Dedicated team assigned for each shifting project",
        "Minimal disruption to your daily routine",
        "Commercial and industrial shifting available",
      ]}
      cta={{ title: "Planning to Shift?", text: "Get a free quote from our shifting experts today." }}
      side={{ src: "/images/shifiting5.webp", alt: "Shifting Service", title: "End-to-End", text: "Complete Shifting Solution" }}
    />
  )
}
