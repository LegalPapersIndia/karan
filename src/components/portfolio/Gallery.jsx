import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Expand } from "lucide-react";
import { PORTFOLIO } from "../../data/portfolio";

const FILTERS = ["All", ...new Set(PORTFOLIO.map((p) => p.type))];

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const items = PORTFOLIO.filter((p) => filter === "All" || p.type === filter);

  return (
    <section id="gallery" className="scroll-mt-20 bg-paper px-5 py-16 text-wine md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap justify-center gap-3">
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)}
                    className="relative rounded-full border border-wine/20 px-6 py-2.5 font-bold">
              {filter === f && (
                <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-wine" />
              )}
              <span className={`relative ${filter === f ? "text-white" : ""}`}>{f}</span>
            </button>
          ))}
        </div>

        <div className="mt-12 columns-2 gap-4 lg:columns-4">
          <AnimatePresence>
            {items.map((item, i) => (
              <motion.button key={item.title} onClick={() => setSelected(item)}
                             initial={{ opacity: 0, scale: 0.85 }}
                             animate={{ opacity: 1, scale: 1 }}
                             exit={{ opacity: 0, scale: 0.85 }}
                             className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-blush">
                <img src={item.image} alt={item.title} loading="lazy"
                     className={`w-full object-cover transition duration-500 group-hover:scale-110 ${
                       i % 3 === 0 ? "aspect-[3/5]" : "aspect-[4/5]"
                     }`} />
                <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-wine/80 p-3 text-white opacity-0 transition group-hover:opacity-100 group-focus:opacity-100">
                  <Expand />
                  <span className="text-lg font-extrabold">{item.title}</span>
                  <span className="text-sm text-blush">{item.type}</span>
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      onClick={() => setSelected(null)}
                      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-5">
            <button aria-label="Close" className="absolute right-5 top-5 text-white">
              <X size={32} />
            </button>
            <motion.img initial={{ scale: 0.8 }} animate={{ scale: 1 }}
                        src={selected.image} alt={selected.title}
                        className="max-h-[85vh] max-w-full rounded-2xl" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}