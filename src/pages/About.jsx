import AboutHero from "../components/about/AboutHero";
import Story from "../components/about/Story";
import Mission from "../components/about/Mission";
import Values from "../components/about/Values";
import Cta from "../components/home/Cta";

export default function About() {
  return (
    <>
      <AboutHero />
      <Story />
      <Mission />
      <Values />
      <Cta />
    </>
  );
}