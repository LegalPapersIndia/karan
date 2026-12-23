import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { waLink } from "../../config/site";

const STEPS = [
  { title: "Discuss", image: "/images/step1.png", text: "Tell us about your brand and goals on WhatsApp." },
  { title: "Plan", image: "/images/step2.png", text: "We shape the idea, script and content calendar." },
  { title: "Shoot", image: "/images/step3.png", text: "Our team films and edits your content." },
  { title: "Launch", image: "/images/step4.png", text: "We publish, track the response and improve." },
];

export default function Process() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const playing = inView && !paused && !reduceMotion;

  return (
    <section className="bg-paper py-16 text-wine md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">From idea to launch</h2>

        <div ref={ref} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
             className="mt-12 flex flex-col gap-3 md:h-[520px] md:flex-row">
          {STEPS.map((step, i) => {
            const open = active === i;
            return (
              <button key={step.title} onClick={() => setActive(i)} aria-expanded={open}
                      className={`relative min-w-0 overflow-hidden rounded-3xl bg-wine-dark text-left text-white transition-all duration-700 md:h-full ${
                        open ? "h-[420px] md:flex-[4]" : "h-20 md:flex-1"
                      }`}>
                <img src={step.image} alt={step.title}
                     className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${
                       open ? "scale-100" : "scale-110 grayscale"
                     }`} />
                <span className="absolute inset-0 bg-gradient-to-t from-wine-dark via-wine-dark/30 to-transparent" />

                <span className="absolute inset-x-4 top-4 h-1 overflow-hidden rounded-full bg-white/30">
                  {open && (
                    <motion.span
                      key={playing ? "playing" : "still"}
                      initial={{ width: playing ? "0%" : "100%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: playing ? 4 : 0, ease: "linear" }}
                      onAnimationComplete={() => playing && setActive((i + 1) % STEPS.length)}
                      className="block h-full bg-white"
                    />
                  )}
                </span>

                <span className="absolute inset-x-0 bottom-0 block p-5 md:p-7">
                  <span className={`block font-extrabold ${open ? "text-4xl md:text-5xl" : "text-xl"}`}>
                    {step.title}
                  </span>
                  {open && (
                    <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                                 transition={{ delay: 0.3 }}
                                 className="mt-2 block max-w-sm text-white/80">
                      {step.text}
                    </motion.span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <p className="text-2xl font-bold">Ready to put your brand in the right hands?</p>
          <a href={waLink()} target="_blank" rel="noreferrer"
             className="flex items-center gap-2 rounded-full bg-wine px-7 py-3.5 font-bold text-white hover:bg-wine-dark">
            <MessageCircle size={18} /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}