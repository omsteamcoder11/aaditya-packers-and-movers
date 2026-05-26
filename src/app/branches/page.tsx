import BranchesHero from "@/components/branches/BranchesHero";
import BranchesGrid from "@/components/branches/BranchesGrid";

export const metadata = {
  title: "Our Branches | Star Packers & Movers",
  description:
    "Find Star Packers & Movers branch offices across Chennai — Vanagaram, Arumbakkam, Pallavaram & Koyambedu. Available 24x7.",
};

export default function BranchesPage() {
  return (
    <main>
      <BranchesHero />
      <BranchesGrid />
    </main>
  );
}