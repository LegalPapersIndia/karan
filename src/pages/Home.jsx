import Hero from "../components/home/Hero";
import ServicesSection from "../components/home/ServicesSection";
import Reels from "../components/home/Reels";
import WhyUs from "../components/home/WhyUs";
import Process from "../components/home/Process";
import Faq from "../components/home/Faq";
import Cta from "../components/home/Cta";
import BeforeAfter from "../components/home/BeforeAfter";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <Reels />
      <BeforeAfter />
      <WhyUs />
      <Process />
      <Faq />
      <Cta />
    </>
  );
}