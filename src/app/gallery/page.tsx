import GalleryHero from "@/components/gallery/GalleryHero";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import StatsCounter from "@/components/about/StatsCounter";

export const metadata = {
  title: "Gallery | Aaditya Packers & Movers",
  description:
    "View our gallery of professional packing, loading, transportation and moving services across Tamil Nadu, Kerala, Karnataka & Andhra Pradesh.",
};

export default function GalleryPage() {
  return (
    <main>
      <GalleryHero />
      <GalleryGrid />
      <StatsCounter />
    </main>
  );
}