import { useState } from "react";
import { motion } from "framer-motion";
import { MoveHorizontal } from "lucide-react";

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);

  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
      <div>
        <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Same product, sharper frame</h2>
        <p className="mt-4 max-w-md text-white/70">
          Drag the handle to see what lighting, styling and editing can do.
        </p>
      </div>

      <motion.div initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }} transition={{ duration: 0.7 }}
                  className="relative mx-auto aspect-[4/5] w-full max-w-md select-none overflow-hidden rounded-3xl bg-wine-dark shadow-2xl">
        <img src="/images/after.png" alt="Product after a studio shoot"
             className="absolute inset-0 h-full w-full object-cover" />
        <img src="/images/before.png" alt="Product before the shoot"
             className="absolute inset-0 h-full w-full object-cover"
             style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />

        <span className="absolute left-4 top-4 rounded-full bg-black/60 px-4 py-1 text-sm font-bold">Before</span>
        <span className="absolute right-4 top-4 rounded-full bg-blush px-4 py-1 text-sm font-bold text-wine">After</span>

        <div className="absolute inset-y-0 w-1 -translate-x-1/2 bg-white" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-wine shadow-xl">
            <MoveHorizontal size={22} />
          </span>
        </div>

        <input type="range" min="0" max="100" value={pos}
               onChange={(e) => setPos(Number(e.target.value))}
               aria-label="Compare before and after"
               className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
      </motion.div>
    </section>
  );
}