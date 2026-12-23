// import { useRef } from "react";
// import { motion, useScroll, useTransform } from "framer-motion";

// export default function Story() {
//   const ref = useRef(null);
//   const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
//   const up = useTransform(scrollYProgress, [0, 1], [60, -60]);
//   const down = useTransform(scrollYProgress, [0, 1], [-40, 40]);

//   return (
//     <section ref={ref} className="overflow-hidden bg-paper py-20 text-wine md:py-28">
//       <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:grid-cols-2">
//         <div>
//           <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Our story</h2>
//           <p className="mt-6 text-lg text-wine/80">
//             Good products often go unnoticed because their content does not do them justice.
//             VIDME Media was started to close that gap.
//           </p>
//           <p className="mt-4 text-wine/70">
//             We bring strategy, shooting and editing together, so your brand speaks with one
//             clear voice across every platform.
//           </p>
//         </div>

//         <div className="relative mx-auto h-[420px] w-full max-w-md md:h-[520px]">
//           <motion.img style={{ y: up, rotate: -6 }} src="/images/about-1.png" alt="Team planning a shoot"
//                       className="absolute left-0 top-6 aspect-[4/5] w-3/5 rounded-2xl border-8 border-white bg-blush object-cover shadow-xl" />
//           <motion.img style={{ y: down, rotate: 5 }} src="/images/about-2.png" alt="Editor working on a video"
//                       className="absolute bottom-6 right-0 aspect-[4/5] w-3/5 rounded-2xl border-8 border-white bg-blush object-cover shadow-xl" />
//         </div>
//       </div>
//     </section>
//   );
// }




import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sparkles, Clapperboard } from "lucide-react";

const CHAPTERS = [
  {
    icon: Search, title: "The gap we saw", image: "/images/about-1.png",
    text: "Good products often go unnoticed because their content does not do them justice. A great business deserves more than a blurry photo and a post written in a hurry.",
    tags: ["Weak visuals", "No clear message", "Irregular posting"],
  },
  {
    icon: Sparkles, title: "The idea behind VIDME", image: "/images/about-2.png",
    text: "Bring strategy, shooting and editing under one roof, so a brand does not have to explain itself again to every new person. One team, one voice, one look across every platform.",
    tags: ["Strategy", "Production", "Editing"],
  },
  {
    icon: Clapperboard, title: "How we think today", image: "/images/why.png",
    text: "Every frame should have a job: stop the scroll, explain the product or build trust. If it does none of these, we rework it before it goes out.",
    tags: ["Attention", "Clarity", "Trust"],
  },
];

export default function Story() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-paper py-20 text-wine md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">Our story</h2>
        <p className="mt-4 max-w-xl text-lg text-wine/70">
          VIDME Media began with a simple belief: your brand should look as good as the work behind it.
        </p>

        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div className="sticky top-28 hidden h-[70vh] overflow-hidden rounded-[2.5rem] bg-blush shadow-2xl shadow-wine/30 md:block">
            <AnimatePresence initial={false}>
              <motion.img key={active} src={CHAPTERS[active].image} alt={CHAPTERS[active].title}
                          initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.2 }}
                          animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }}
                          exit={{ opacity: 0.99 }}
                          transition={{ duration: 0.8, ease: "easeInOut" }}
                          className="absolute inset-0 h-full w-full object-cover" />
            </AnimatePresence>
          </div>

          <div>
            {CHAPTERS.map(({ icon: Icon, title, text, tags, image }, i) => (
              <motion.article key={title} onViewportEnter={() => setActive(i)}
                              viewport={{ margin: "-45% 0px -45% 0px" }}
                              className={`flex flex-col justify-center py-8 transition-opacity duration-500 md:min-h-[70vh] ${
                                active === i ? "" : "md:opacity-30"
                              }`}>
                <img src={image} alt={title} className="mb-6 aspect-video w-full rounded-3xl object-cover md:hidden" />
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-wine text-blush">
                  <Icon size={30} />
                </span>
                <h3 className="mt-6 text-3xl font-extrabold md:text-4xl">{title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-wine/80">{text}</p>
                <ul className="mt-6 flex flex-wrap gap-3">
                  {tags.map((tag) => (
                    <li key={tag} className="rounded-full bg-blush px-4 py-2 text-sm font-bold">{tag}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}