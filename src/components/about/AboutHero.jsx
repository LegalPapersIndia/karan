import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section className="px-5 py-20 text-center md:py-32">
      <h1 className="mx-auto max-w-5xl text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
        We don’t pitch theory.
        <span className="flex flex-wrap items-center justify-center gap-4">
          We create
          <motion.span initial={{ width: 0 }} animate={{ width: "2.4em" }}
                       transition={{ delay: 0.5, duration: 0.9, ease: "easeInOut" }}
                       className="inline-block h-[0.95em] overflow-hidden rounded-full bg-blush">
            <img src="/images/about-pill.png" alt="" className="h-full w-full object-cover" />
          </motion.span>
          frames.
        </span>
      </h1>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
                className="mx-auto mt-8 max-w-xl text-lg text-white/75">
        VIDME Media is a creative marketing agency for brands that want real attention.
      </motion.p>
    </section>
  );
}