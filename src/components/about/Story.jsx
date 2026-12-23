import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Story() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const up = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const down = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section ref={ref} className="overflow-hidden bg-paper py-20 text-wine md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Our story</h2>
          <p className="mt-6 text-lg text-wine/80">
            Good products often go unnoticed because their content does not do them justice.
            VIDME Media was started to close that gap.
          </p>
          <p className="mt-4 text-wine/70">
            We bring strategy, shooting and editing together, so your brand speaks with one
            clear voice across every platform.
          </p>
        </div>

        <div className="relative mx-auto h-[420px] w-full max-w-md md:h-[520px]">
          <motion.img style={{ y: up, rotate: -6 }} src="/images/about-1.png" alt="Team planning a shoot"
                      className="absolute left-0 top-6 aspect-[4/5] w-3/5 rounded-2xl border-8 border-white bg-blush object-cover shadow-xl" />
          <motion.img style={{ y: down, rotate: 5 }} src="/images/about-2.png" alt="Editor working on a video"
                      className="absolute bottom-6 right-0 aspect-[4/5] w-3/5 rounded-2xl border-8 border-white bg-blush object-cover shadow-xl" />
        </div>
      </div>
    </section>
  );
}