import PortfolioHero from "../components/portfolio/PortfolioHero";
import Gallery from "../components/portfolio/Gallery";
import Reels from "../components/home/Reels";
import Cta from "../components/home/Cta";

export default function Portfolio() {
  return (
    <>
      <PortfolioHero />
      <Gallery />
      <Reels />
      <Cta />
    </>
  );
}