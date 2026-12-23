import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, MessageCircle } from "lucide-react";
import { waLink } from "../../config/site";

const FAQS = [
  { q: "What services do you offer?", a: "Social media management, content creation, product shoots, personal branding, UGC ads and real estate videos." },
  { q: "How do we get started?", a: "Send us a message on WhatsApp with your brand name and goals. We will take it from there." },
  { q: "Can I take only one service?", a: "Yes, tell us which service you need and we will discuss the scope with you." },
  { q: "How much does it cost?", a: "The price depends on the service and the amount of work. Message us for a quote." },
  { q: "How long does a project take?", a: "It depends on the scope. We share the timeline with you before the work starts." },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[2fr_3fr] md:py-24">
      <div>
        <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Questions, answered</h2>
        <p className="mt-4 text-white/70">Still unsure about something? Ask us directly.</p>
        <a href={waLink("Hi VIDME Media, I have a question.")} target="_blank" rel="noreferrer"
           className="mt-8 inline-flex items-center gap-2 rounded-full bg-blush px-7 py-3.5 font-bold text-wine hover:bg-white">
          <MessageCircle size={18} /> Ask on WhatsApp
        </a>
      </div>

      <div className="space-y-3">
        {FAQS.map(({ q, a }, i) => {
          const active = open === i;
          return (
            <motion.div key={q} layout
                        className={`overflow-hidden rounded-2xl transition-colors ${
                          active ? "bg-blush text-wine" : "bg-wine-dark text-white"
                        }`}>
              <button onClick={() => setOpen(active ? null : i)} aria-expanded={active}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left text-lg font-bold">
                {q}
                <motion.span animate={{ rotate: active ? 135 : 0 }} className="shrink-0">
                  <Plus />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {active && (
                  <motion.div initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}>
                    <p className="px-5 pb-5 text-wine/80">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}