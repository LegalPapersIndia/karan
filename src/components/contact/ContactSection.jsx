import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { SERVICES } from "../../data/services";
import { ADDRESS, CONTACT_EMAIL, WHATSAPP_NUMBER, waLink } from "../../config/site";

const DETAILS = [
  { icon: Phone, label: "Call us", value: "+91 99581 99854", href: `tel:+${WHATSAPP_NUMBER}` },
  { icon: Mail, label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { icon: MapPin, label: "Visit us", value: ADDRESS, href: "#location" },
];

const FIELD = "w-full rounded-xl border border-wine/20 bg-white px-4 py-3.5 text-wine outline-none focus:border-wine focus:ring-2 focus:ring-blush";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", message: "" });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const text = `New enquiry\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nMessage: ${form.message || "-"}`;
    window.open(waLink(text), "_blank", "noopener");
  };

  return (
    <section id="enquiry" className="scroll-mt-20 bg-paper px-5 py-16 text-wine md:py-24">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-wine/20 md:grid-cols-[2fr_3fr]">
        <div className="bg-wine p-8 text-white md:p-10">
          <h2 className="text-3xl font-extrabold">Get in touch</h2>
          <p className="mt-3 text-white/70">Reach us in whichever way suits you.</p>
          <div className="mt-10 space-y-7">
            {DETAILS.map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href} className="group flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blush text-wine transition group-hover:scale-110">
                  <Icon size={20} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-blush">{label}</span>
                  <span className="block break-words font-bold">{value}</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={submit} className="space-y-4 p-8 md:p-10">
          <h2 className="text-3xl font-extrabold">Send an enquiry</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <input name="name" value={form.name} onChange={update} required
                   placeholder="Your name" aria-label="Your name" className={FIELD} />
            <input name="phone" type="tel" value={form.phone} onChange={update} required
                   pattern="[0-9]{10}" title="Enter a 10 digit mobile number" maxLength={10}
                   placeholder="Mobile number" aria-label="Mobile number" className={FIELD} />
          </div>
          <select name="service" value={form.service} onChange={update} required
                  aria-label="Service" className={FIELD}>
            <option value="">Select a service</option>
            {SERVICES.map((s) => <option key={s.title}>{s.title}</option>)}
          </select>
          <textarea name="message" rows="5" value={form.message} onChange={update}
                    placeholder="Tell us about your project" aria-label="Message" className={FIELD} />
          <button className="flex w-full items-center justify-center gap-2 rounded-full bg-wine py-4 font-bold text-white hover:bg-wine-dark">
            <Send size={18} /> Send on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}