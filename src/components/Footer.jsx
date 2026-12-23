import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone, Mail, Play } from "lucide-react";
import { FaInstagram, FaFacebookF, FaXTwitter, FaLinkedinIn, FaYoutube } from "react-icons/fa6";
import { NAV_LINKS, CONTACT_EMAIL, SOCIAL_LINKS, waLink } from "../config/site";
import { SERVICES } from "../data/services";

const CONTACTS = [
  { icon: Phone, label: "+91 99581 99854", href: waLink() },
  { icon: Mail, label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
];

const SOCIALS = [
  { icon: FaInstagram, label: "Instagram", href: SOCIAL_LINKS.instagram },
  { icon: FaFacebookF, label: "Facebook", href: SOCIAL_LINKS.facebook },
  { icon: FaXTwitter, label: "X", href: SOCIAL_LINKS.x },
  { icon: FaLinkedinIn, label: "LinkedIn", href: SOCIAL_LINKS.linkedin },
    { icon: FaYoutube, label: "YouTube", href: SOCIAL_LINKS.youtube },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-wine-dark">
      <div className="-rotate-1 scale-105 bg-blush py-2.5 text-wine">
        <motion.div className="flex w-max" animate={{ x: ["0%", "-50%"] }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}>
          {[...SERVICES, ...SERVICES].map((s, i) => (
            <span key={i} className="flex items-center gap-6 whitespace-nowrap pr-6 text-xl font-extrabold">
              {s.title} <Play size={14} fill="currentColor" />
            </span>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 md:grid-cols-3">
        <div>
          <img src="/vidme-logo.png" alt="VIDME Media" className="h-14" />
          <p className="mt-5 max-w-xs text-white/70">We deliver frames that sell.</p>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                 className="flex h-11 w-11 items-center justify-center rounded-full border border-blush/30 text-blush transition hover:-translate-y-1 hover:bg-blush hover:text-wine">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <nav className="flex flex-col items-start gap-3">
          <h3 className="text-lg font-bold text-blush">Explore</h3>
          {NAV_LINKS.map((link) => (
            <Link key={link.path} to={link.path}
                  className="text-white/70 transition hover:translate-x-1 hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="space-y-4">
          <h3 className="text-lg font-bold text-blush">Get in touch</h3>
          {CONTACTS.map(({ icon: Icon, label, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer"
               className="flex items-center gap-3 text-white/70 hover:text-white">
              <Icon size={18} className="text-blush" /> {label}
            </a>
          ))}
        </div>
      </div>

      <motion.p aria-hidden="true"
                initial={{ y: 80, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }} transition={{ duration: 0.9 }}
                className="text-center text-[24vw] font-extrabold leading-none text-blush/15">
        VIDME
      </motion.p>

     <p className="border-t border-white/10 px-5 py-3 pr-20 text-center text-sm text-white/50">
        © {new Date().getFullYear()} VIDME Media. All rights reserved.
      </p>
    </footer>
  );
}