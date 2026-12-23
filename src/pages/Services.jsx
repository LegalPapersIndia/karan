import ServicesHero from "../components/services/ServicesHero";
import ServiceStack from "../components/services/ServiceStack";
import Faq from "../components/home/Faq";
import Cta from "../components/home/Cta";

export default function Services() {
  return (
    <>
      <ServicesHero />
      <ServiceStack />
      <Faq />
      <Cta />
    </>
  );
}