import AboutHero from "@/components/about/AboutHero";
import CompanyStory from "@/components/about/CompanyStory";
import WhyChooseUs from "@/components/about/WhyChooseUs";
import StatsCounter from "@/components/about/StatsCounter";

export const metadata = {
  title: "About Us | Star Packers & Movers",
  description:
    "Learn about Star Packers & Movers, our story, and why we are the most trusted packers and movers in Tamil Nadu, Kerala, Karnataka & Andhra Pradesh.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <CompanyStory />
      <StatsCounter />
      <WhyChooseUs />
      
    </main>
  );
}