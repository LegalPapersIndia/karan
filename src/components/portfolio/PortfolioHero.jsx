import { motion } from "framer-motion";
import { ArrowDown, MessageCircle } from "lucide-react";
import { PORTFOLIO } from "../../data/portfolio";
import { waLink } from "../../config/site";

const COLUMNS = [PORTFOLIO.slice(0, 3), PORTFOLIO.slice(3, 6), PORTFOLIO.slice(5, 8)];

function Column({ items, reverse, duration }) {
  return (
    <motion.div animate={{ y: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
                transition={{ duration, repeat: Infinity, ease: "linear" }}>
      {[...items, ...items].map((item, i) => (
        <img key={i} src={item.image} alt=""
             className="mb-4 aspect-[3/4] w-full rounded-2xl bg-wine object-cover" />
      ))}
    </motion.div>
  );
}

export default function PortfolioHero() {
  return (
    <section className="overflow-hidden bg-wine-dark">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:py-0">
        <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}>
          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
            Frames that speak for the brand
          </h1>
          <p className="mt-6 max-w-md text-lg text-white/75">
            Sample visuals across product, portrait, UGC, social and real estate.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#gallery"
               className="flex items-center gap-2 rounded-full bg-blush px-7 py-3.5 font-bold text-wine hover:bg-white">
              <ArrowDown size={18} /> See the gallery
            </a>
            <a href={waLink()} target="_blank" rel="noreferrer"
               className="flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-bold hover:bg-white/10">
              <MessageCircle size={18} /> Start a project
            </a>
          </div>
        </motion.div>

        <div className="relative h-[440px] overflow-hidden md:h-[640px]">
          <div className="grid rotate-6 scale-110 grid-cols-3 gap-4">
            <Column items={COLUMNS[0]} duration={22} />
            <Column items={COLUMNS[1]} duration={28} reverse />
            <Column items={COLUMNS[2]} duration={25} />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-wine-dark via-transparent to-wine-dark" />
        </div>
      </div>
    </section>
  );
}