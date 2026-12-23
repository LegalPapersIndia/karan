import { motion } from "framer-motion";
import { SERVICES } from "../../data/services";

function Row({ items, reverse }) {
  return (
    <motion.div className="flex w-max" animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}>
      {[...items, ...items].map((s, i) => (
        <img key={i} src={s.image} alt="" className="mr-4 h-44 w-36 rounded-2xl object-cover md:h-64 md:w-52" />
      ))}
    </motion.div>
  );
}

export default function ServicesHero() {
  return (
    <section className="overflow-hidden py-16 md:py-24">
      <h1 className="px-5 text-center text-5xl font-extrabold tracking-tight md:text-7xl">
        Everything your brand needs on camera
      </h1>
      <p className="mx-auto mt-6 max-w-xl px-5 text-center text-lg text-white/75">
        Pick one service or let us handle the complete journey.
      </p>
      <div className="mt-14 -rotate-3 space-y-4">
        <Row items={SERVICES} />
        <Row items={[...SERVICES].reverse()} reverse />
      </div>
    </section>
  );
}