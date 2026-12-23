import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Target, Zap, Eye, MessagesSquare } from "lucide-react";

const POINTS = [
  { icon: Target, title: "Sharp positioning", text: "We define what makes your brand different before we shoot anything." },
  { icon: Eye, title: "Scroll-stopping visuals", text: "Every frame is planned to hold attention in the first few seconds." },
  { icon: Zap, title: "Action over theory", text: "No long pitch decks. We plan, shoot and publish." },
  { icon: MessagesSquare, title: "Direct communication", text: "Share ideas and feedback with us on WhatsApp." },
];

const CORNERS = [
  "left-4 top-4 border-l-2 border-t-2",
  "right-4 top-4 border-r-2 border-t-2",
  "bottom-4 left-4 border-b-2 border-l-2",
  "bottom-4 right-4 border-b-2 border-r-2",
];

export default function WhyUs() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section ref={ref} className="bg-wine-dark py-16 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="max-w-2xl text-4xl font-extrabold tracking-tight md:text-6xl">
          Why brands choose VIDME
        </h2>

        <div className="mt-14 grid items-start gap-14 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-sm md:sticky md:top-28"
          >
            <div className="absolute inset-0 rotate-6 rounded-2xl border border-blush/40" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <motion.img src="/images/why.png" alt="Creative team reviewing a shoot" style={{ y }}
                          className="h-full w-full scale-[1.15] object-cover" />
              {CORNERS.map((pos) => (
                <span key={pos} className={`absolute h-8 w-8 border-white ${pos}`} />
              ))}
              <span className="absolute left-7 top-7 flex items-center gap-2 text-sm font-bold">
                <motion.span animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.4, repeat: Infinity }}
                             className="h-3 w-3 rounded-full bg-red-500" />
                REC
              </span>
            </div>
          </motion.div>

          <ul className="space-y-10">
            {POINTS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="sticky" style={{ top: 110 + i * 22 }}>
                <motion.div
                  initial={{ opacity: 0, x: 60, rotate: 6 }}
                  whileInView={{ opacity: 1, x: 0, rotate: i % 2 ? 1.5 : -1.5 }}
                  whileHover={{ rotate: 0, scale: 1.02 }}
                  viewport={{ once: true }}
                  className="min-h-56 rounded-2xl bg-blush p-8 text-wine shadow-[0_-10px_30px_rgba(0,0,0,0.25)]"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-wine text-blush">
                    <Icon size={26} />
                  </span>
                  <h3 className="mt-5 text-2xl font-extrabold">{title}</h3>
                  <p className="mt-2 text-wine/80">{text}</p>
                </motion.div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}