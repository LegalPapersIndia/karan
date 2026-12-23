// import { useState } from "react";
// import { motion } from "framer-motion";
// import { Lightbulb, ShieldCheck, Clock, Users } from "lucide-react";

// const VALUES = [
//   { icon: Lightbulb, title: "Creativity", text: "Fresh ideas made for your brand, not copied templates." },
//   { icon: ShieldCheck, title: "Honesty", text: "Clear advice about what will work and what will not." },
//   { icon: Clock, title: "Commitment", text: "We agree on a timeline and keep you updated." },
//   { icon: Users, title: "Partnership", text: "We treat your brand goals as our own." },
// ];

// export default function Values() {
//   const [flipped, setFlipped] = useState(null);

//   return (
//     <section className="mx-auto max-w-7xl px-5 py-16 md:py-24">
//       <h2 className="text-center text-4xl font-extrabold tracking-tight md:text-5xl">What we stand for</h2>

//       <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
//         {VALUES.map(({ icon: Icon, title, text }, i) => (
//           <button key={title} className="h-72 [perspective:1000px]"
//                   onMouseEnter={() => setFlipped(i)} onMouseLeave={() => setFlipped(null)}
//                   onFocus={() => setFlipped(i)} onBlur={() => setFlipped(null)}>
//             <motion.span animate={{ rotateY: flipped === i ? 180 : 0 }} transition={{ duration: 0.6 }}
//                          className="relative block h-full w-full [transform-style:preserve-3d]">
//               <span className="absolute inset-0 flex flex-col items-center justify-center gap-5 rounded-3xl bg-blush text-wine [backface-visibility:hidden]">
//                 <Icon size={44} />
//                 <span className="text-2xl font-extrabold">{title}</span>
//               </span>
//               <span className="absolute inset-0 flex items-center justify-center rounded-3xl bg-paper p-8 text-lg font-medium text-wine [backface-visibility:hidden] [transform:rotateY(180deg)]">
//                 {text}
//               </span>
//             </motion.span>
//           </button>
//         ))}
//       </div>
//     </section>
//   );
// }



import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lightbulb, ShieldCheck, Clock, Users } from "lucide-react";

const VALUES = [
  { icon: Lightbulb, title: "Creativity", image: "/images/about-1.png", text: "Fresh ideas made for your brand, not copied templates." },
  { icon: ShieldCheck, title: "Honesty", image: "/images/branding.png", text: "Clear advice about what will work and what will not." },
  { icon: Clock, title: "Commitment", image: "/images/about-2.png", text: "We agree on a timeline and keep you updated." },
  { icon: Users, title: "Partnership", image: "/images/why.png", text: "We treat your brand goals as our own." },
];

export default function Values() {
  const [active, setActive] = useState(0);
  const current = VALUES[active];

  return (
    <section className="bg-paper py-16 text-wine md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">What we stand for</h2>

        <div className="mt-12 grid items-center gap-10 md:grid-cols-[3fr_2fr]">
          <div className="space-y-3">
            {VALUES.map(({ icon: Icon, title, text }, i) => {
              const open = active === i;
              return (
                <button key={title} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}
                        aria-expanded={open}
                        className="relative block w-full overflow-hidden rounded-3xl border border-wine/15 text-left">
                  <motion.span initial={false} animate={{ scaleX: open ? 1 : 0 }}
                               transition={{ duration: 0.5, ease: "easeInOut" }}
                               className="absolute inset-0 origin-left bg-gradient-to-r from-wine-dark to-wine" />
                  <span className={`relative block p-6 transition-colors duration-500 md:px-8 ${open ? "text-white" : ""}`}>
                    <span className="flex items-center justify-between gap-4">
                      <span className="text-3xl font-extrabold md:text-5xl">{title}</span>
                      <motion.span animate={{ rotate: open ? 360 : 0, scale: open ? 1.15 : 1 }}
                                   transition={{ duration: 0.6 }}
                                   className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blush text-wine">
                        <Icon size={26} />
                      </motion.span>
                    </span>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.span initial={{ height: 0, opacity: 0 }}
                                     animate={{ height: "auto", opacity: 1 }}
                                     exit={{ height: 0, opacity: 0 }}
                                     className="block overflow-hidden">
                          <span className="block max-w-md pt-3 text-lg text-white/80">{text}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
            <motion.div animate={{ rotate: active % 2 ? -6 : 6 }}
                        className="absolute inset-0 rounded-[2.5rem] bg-blush" />
            <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] bg-wine-dark shadow-2xl shadow-wine/30">
              <AnimatePresence>
                <motion.img key={current.image} src={current.image} alt={current.title}
                            initial={{ clipPath: "circle(0% at 50% 50%)", scale: 1.25 }}
                            animate={{ clipPath: "circle(75% at 50% 50%)", scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="absolute inset-0 h-full w-full object-cover" />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}