import ContactHero from "../components/contact/ContactHero";
import ContactSection from "../components/contact/ContactSection";
import LocationMap from "../components/contact/LocationMap";
import Faq from "../components/home/Faq";

export default function Contact() {
  return (
    <>
      <ContactHero />
      <ContactSection />
      <LocationMap />
      <Faq />
    </>
  );
}