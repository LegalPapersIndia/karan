import { useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb, ShieldCheck, Clock, Users } from "lucide-react";

const VALUES = [
  { icon: Lightbulb, title: "Creativity", text: "Fresh ideas made for your brand, not copied templates." },
  { icon: ShieldCheck, title: "Honesty", text: "Clear advice about what will work and what will not." },
  { icon: Clock, title: "Commitment", text: "We agree on a timeline and keep you updated." },
  { icon: Users, title: "Partnership", text: "We treat your brand goals as our own." },
];

export default function Values() {
  const [flipped, setFlipped] = useState(null);

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:py-24">
      <h2 className="text-center text-4xl font-extrabold tracking-tight md:text-5xl">What we stand for</h2>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {VALUES.map(({ icon: Icon, title, text }, i) => (
          <button key={title} className="h-72 [perspective:1000px]"
                  onMouseEnter={() => setFlipped(i)} onMouseLeave={() => setFlipped(null)}
                  onFocus={() => setFlipped(i)} onBlur={() => setFlipped(null)}>
            <motion.span animate={{ rotateY: flipped === i ? 180 : 0 }} transition={{ duration: 0.6 }}
                         className="relative block h-full w-full [transform-style:preserve-3d]">
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-5 rounded-3xl bg-blush text-wine [backface-visibility:hidden]">
                <Icon size={44} />
                <span className="text-2xl font-extrabold">{title}</span>
              </span>
              <span className="absolute inset-0 flex items-center justify-center rounded-3xl bg-paper p-8 text-lg font-medium text-wine [backface-visibility:hidden] [transform:rotateY(180deg)]">
                {text}
              </span>
            </motion.span>
          </button>
        ))}
      </div>
    </section>
  );
}