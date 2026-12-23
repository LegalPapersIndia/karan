import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { waLink, WHATSAPP_NUMBER } from "../../config/site";

export default function Cta() {
  return (
    <section className="overflow-hidden bg-paper px-5 py-16 md:py-24">
      <div className="relative mx-auto max-w-5xl">
        <motion.div initial={{ rotate: 0 }} whileInView={{ rotate: -4 }} viewport={{ once: true }}
                    className="absolute inset-0 rounded-3xl bg-blush" />
        <motion.div initial={{ rotate: 0 }} whileInView={{ rotate: 2.5 }} viewport={{ once: true }}
                    className="absolute inset-0 rounded-3xl bg-wine/40" />

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    className="relative rounded-3xl bg-wine px-6 py-12 text-center text-white shadow-2xl md:px-16 md:py-16">
          <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">
            Ready to put your brand in the right hands?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/75">
            Tell us what you want to create and we will help you plan it.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href={waLink()} target="_blank" rel="noreferrer"
               className="flex items-center gap-2 rounded-full bg-blush px-8 py-3.5 font-bold text-wine transition hover:scale-105">
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
            <a href={`tel:+${WHATSAPP_NUMBER}`}
               className="flex items-center gap-2 rounded-full border border-white/30 px-8 py-3.5 font-bold hover:bg-white/10">
              <Phone size={18} /> Call us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}