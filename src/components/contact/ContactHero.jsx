import { motion } from "framer-motion";
import { ArrowDown, MessageCircle } from "lucide-react";
import { waLink } from "../../config/site";

export default function ContactHero() {
  return (
    <section className="relative flex min-h-[75vh] items-center overflow-hidden">
      <motion.img src="/images/contact-hero.png" alt="Film set ready for a shoot"
                  initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 2 }}
                  className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-wine-dark via-wine-dark/80 to-transparent" />

      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
                  className="relative mx-auto w-full max-w-7xl px-5 py-20">
        <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
          Let’s create something worth watching
        </h1>
        <p className="mt-6 max-w-md text-lg text-white/80">
          Tell us about your brand and we will take it from there.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <a href="#enquiry"
             className="flex items-center gap-2 rounded-full bg-blush px-7 py-3.5 font-bold text-wine hover:bg-white">
            <ArrowDown size={18} /> Send an enquiry
          </a>
          <a href={waLink()} target="_blank" rel="noreferrer"
             className="flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 font-bold hover:bg-white/10">
            <MessageCircle size={18} /> WhatsApp us
          </a>
        </div>
      </motion.div>
    </section>
  );
}