// import { motion } from "framer-motion";

// export default function AboutHero() {
//   return (
//     <section className="px-5 py-20 text-center md:py-32">
//       <h1 className="mx-auto max-w-5xl text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
//         We don’t pitch theory.
//         <span className="flex flex-wrap items-center justify-center gap-4">
//           We create
//           <motion.span initial={{ width: 0 }} animate={{ width: "2.4em" }}
//                        transition={{ delay: 0.5, duration: 0.9, ease: "easeInOut" }}
//                        className="inline-block h-[0.95em] overflow-hidden rounded-full bg-blush">
//             <img src="/images/about-pill.png" alt="" className="h-full w-full object-cover" />
//           </motion.span>
//           frames.
//         </span>
//       </h1>
//       <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
//                 className="mx-auto mt-8 max-w-xl text-lg text-white/75">
//         VIDME Media is a creative marketing agency for brands that want real attention.
//       </motion.p>
//     </section>
//   );
// }


import { motion } from "framer-motion";
import { MessageCircle, Aperture } from "lucide-react";
import { waLink } from "../../config/site";

const SLATS = [0, 1, 2, 3, 4];

export default function AboutHero() {
  return (
    <section className="overflow-hidden px-5 py-14 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight lg:text-7xl">
            We don’t pitch theory. We create frames.
          </h1>
          <p className="mt-6 max-w-md text-lg text-white/75">
            VIDME Media is a creative marketing agency for brands that want real attention.
          </p>
          <a href={waLink()} target="_blank" rel="noreferrer"
             className="mt-9 inline-flex items-center gap-2 rounded-full bg-blush px-7 py-3.5 font-bold text-wine transition hover:scale-105 hover:bg-white">
            <MessageCircle size={18} /> Start a project
          </a>
        </motion.div>

        <div className="relative">
          <div role="img" aria-label="Creative team reviewing a shoot"
               className="flex h-[400px] gap-2 md:h-[560px] md:gap-3">
            {SLATS.map((i) => (
              <motion.div key={i} className="flex-1"
                          initial={{ y: i % 2 ? 120 : -120, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.2 + i * 0.12, type: "spring", stiffness: 70, damping: 14 }}>
                <motion.div animate={{ y: [0, i % 2 ? 14 : -14, 0] }}
                            transition={{ duration: 6, delay: 1.5, repeat: Infinity, ease: "easeInOut" }}
                            className="relative h-full overflow-hidden rounded-full bg-wine-dark shadow-2xl">
                  <img src="/images/why.png" alt="" className="absolute top-0 h-full max-w-none object-cover"
                       style={{ width: "500%", left: `${-i * 100}%` }} />
                </motion.div>
              </motion.div>
            ))}
          </div>

          <motion.div animate={{ rotate: 360 }} transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                      className="absolute -bottom-6 -left-2 flex h-24 w-24 items-center justify-center rounded-full bg-blush text-wine shadow-xl">
            <Aperture size={48} strokeWidth={1.5} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}