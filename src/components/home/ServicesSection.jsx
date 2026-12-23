import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { SERVICES } from "../../data/services";
import { waLink } from "../../config/site";

export default function ServicesSection() {
  return (
    <section className="bg-paper py-16 text-wine md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">What we do</h2>
        <p className="mt-4 max-w-xl text-wine/70">
          From the first idea to the final frame, one team for your brand.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, text, image }, i) => (
            <motion.a
              key={title}
              href={waLink(`Hi VIDME Media, I am interested in ${title}.`)}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.12 }}
              className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-wine-dark text-white"
            >
              <img src={image} alt={title} loading="lazy"
                   className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-wine-dark via-wine-dark/50 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <Icon className="text-blush" size={28} />
                <h3 className="mt-3 text-2xl font-bold">{title}</h3>
                <p className="mt-2 text-white/80">{text}</p>
                <span className="mt-4 flex items-center gap-2 text-sm font-bold text-blush">
                  <MessageCircle size={16} /> Enquire now
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}