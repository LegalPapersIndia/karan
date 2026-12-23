import { Check, MessageCircle } from "lucide-react";
import { SERVICES } from "../../data/services";
import { waLink } from "../../config/site";

const POINTS = {
  "Social Media Management": ["Content calendar", "Post design and publishing", "Page performance review"],
  "Content Creation": ["Reel ideas and scripts", "Shooting and editing", "Captions and thumbnails"],
  "Product Shoots": ["Studio product photos", "Short product videos", "Retouching"],
  "Personal Branding": ["Profile positioning", "Portrait shoots", "Content for founders"],
  "UGC Ads": ["Ad scripts", "Creator-style videos", "Multiple opening hooks"],
  "Real Estate Videos": ["Property walkthroughs", "Project highlight reels", "Agent intro videos"],
};

export default function ServiceStack() {
  return (
    <section className="bg-paper px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl space-y-10">
        {SERVICES.map(({ icon: Icon, title, text, image }, i) => (
          <article key={title} style={{ top: 100 + i * 14 }}
                   className={`grid overflow-hidden rounded-3xl shadow-[0_-8px_30px_rgba(63,7,8,0.2)] md:sticky md:h-[440px] md:grid-cols-2 ${
                     i % 2 ? "bg-blush text-wine" : "bg-wine text-white"
                   }`}>
            <div className="flex flex-col justify-center p-7 md:p-12">
              <Icon size={36} />
              <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">{title}</h2>
              <p className="mt-3 opacity-80">{text}</p>
              <ul className="mt-5 space-y-2">
                {POINTS[title].map((point) => (
                  <li key={point} className="flex items-center gap-3 font-medium">
                    <Check size={18} /> {point}
                  </li>
                ))}
              </ul>
              <a href={waLink(`Hi VIDME Media, I am interested in ${title}.`)} target="_blank" rel="noreferrer"
                 className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-paper px-6 py-3 font-bold text-wine transition hover:scale-105">
                <MessageCircle size={18} /> Enquire now
              </a>
            </div>
            <div className="h-72 overflow-hidden md:h-full">
              <img src={image} alt={title} loading="lazy"
                   className="h-full w-full object-cover transition duration-700 hover:scale-110" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}