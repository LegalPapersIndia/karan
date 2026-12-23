// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { Play, MessageCircle } from "lucide-react";
// import { waLink } from "../../config/site";

// export default function Hero() {
//   return (
//     <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 md:grid-cols-2 md:py-24">
//       <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
//         <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
//           We deliver frames that sell.
//         </h1>
//         <p className="mt-6 max-w-lg text-lg text-white/75">
//           Social media, content, product shoots, UGC ads and real estate videos
//           built to earn real attention for your brand.
//         </p>
//         <div className="mt-9 flex flex-wrap gap-4">
//           <a href={waLink()} target="_blank" rel="noreferrer"
//              className="flex items-center gap-2 rounded-full bg-blush px-7 py-3.5 font-bold text-wine hover:bg-white">
//             <MessageCircle size={18} /> Chat on WhatsApp
//           </a>
//           <Link to="/portfolio"
//                 className="flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-bold hover:bg-white/10">
//             <Play size={18} /> View our work
//           </Link>
//         </div>
//       </motion.div>

//       <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
//         <motion.div initial={{ rotate: 0 }} animate={{ rotate: -8 }} transition={{ delay: 0.4 }}
//                     className="absolute inset-0 bg-blush/50" />
//         <motion.div initial={{ rotate: 0 }} animate={{ rotate: 5 }} transition={{ delay: 0.5 }}
//                     className="absolute inset-0 bg-blush" />
//         <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}
//                     className="absolute inset-0 bg-paper p-3 shadow-2xl">
//           <img src="/images/hero.png" alt="Creator shooting brand content"
//                className="h-full w-full bg-wine-dark object-cover" />
//         </motion.div>
//       </div>
//     </section>
//   );
// }

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, MessageCircle } from "lucide-react";
import { waLink } from "../../config/site";
import { SERVICES } from "../../data/services";

const LINES = ["We deliver", "frames that sell."];

const CORNERS = [
  "left-4 top-4 border-l-2 border-t-2",
  "right-4 top-4 border-r-2 border-t-2",
  "bottom-20 left-4 border-b-2 border-l-2",
  "bottom-20 right-4 border-b-2 border-r-2",
];

export default function Hero() {
  return (
    <section className="relative flex h-[calc(100svh-5rem)] min-h-[600px] flex-col justify-end overflow-hidden bg-wine-dark">
      <motion.img src="/images/hero-wide.png" alt="Director filming on a studio set"
                  initial={{ scale: 1.25 }} animate={{ scale: 1 }}
                  transition={{ duration: 2.4, ease: "easeOut" }}
                  className="absolute inset-0 h-full w-full object-cover object-[70%_center]" />
      <div className="absolute inset-0 bg-gradient-to-r from-wine-dark via-wine-dark/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-wine-dark via-transparent to-transparent" />

      {CORNERS.map((pos) => (
        <motion.span key={pos} initial={{ opacity: 0, scale: 2 }} animate={{ opacity: 0.6, scale: 1 }}
                     transition={{ delay: 1, duration: 0.6 }}
                     className={`absolute h-10 w-10 border-white ${pos}`} />
      ))}

      <div className="relative mx-auto w-full max-w-7xl px-8 pb-12">
        <h1 className="text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
          {LINES.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-2">
              <motion.span initial={{ y: "110%" }} animate={{ y: 0 }}
                           transition={{ delay: 0.4 + i * 0.18, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                           className="block">
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}>
          <p className="mt-4 max-w-md text-lg text-white/80">
            Strategy, shoots and content built to earn real attention for your brand.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={waLink()} target="_blank" rel="noreferrer"
               className="flex items-center gap-2 rounded-full bg-blush px-7 py-3.5 font-bold text-wine transition hover:scale-105 hover:bg-white">
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
            <Link to="/portfolio"
                  className="flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 font-bold backdrop-blur hover:bg-white/10">
              <Play size={18} /> View our work
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="relative overflow-hidden border-t border-white/15 bg-black/20 py-4 backdrop-blur">
        <motion.div className="flex w-max" animate={{ x: ["0%", "-50%"] }}
                    transition={{ duration: 35, repeat: Infinity, ease: "linear" }}>
          {[...SERVICES, ...SERVICES].map((s, i) => (
            <span key={i} className="flex items-center gap-2 whitespace-nowrap pr-12 font-bold text-white/80">
              <s.icon size={18} className="text-blush" /> {s.title}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}