import ContactHero from "@/components/contact/ContactHero";
import ContactDetails from "@/components/contact/ContactDetails";
import ContactForm from "@/components/contact/ContactForm";
import ContactMap from "@/components/contact/ContactMap";

export const metadata = {
  title: "Contact Us | Aaditya Packers & Movers",
  description:
    "Contact Aaditya Packers & Movers for professional packing and moving services across Tamil Nadu, Kerala, Karnataka & Andhra Pradesh. Call us 24x7.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactDetails />
      <ContactForm />
      <ContactMap />
    </main>
  );
}