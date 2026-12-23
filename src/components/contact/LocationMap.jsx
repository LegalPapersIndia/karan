import { MapPin, Navigation } from "lucide-react";
import { ADDRESS } from "../../config/site";

const QUERY = encodeURIComponent(ADDRESS);

export default function LocationMap() {
  return (
    <section id="location" className="scroll-mt-20 bg-wine-dark px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <h2 className="text-4xl font-extrabold md:text-5xl">Find us in Noida</h2>
            <p className="mt-3 flex items-center gap-2 text-white/75">
              <MapPin size={18} className="text-blush" /> {ADDRESS}
            </p>
          </div>
          <a href={`https://www.google.com/maps/dir/?api=1&destination=${QUERY}`} target="_blank" rel="noreferrer"
             className="flex w-fit items-center gap-2 rounded-full bg-blush px-7 py-3.5 font-bold text-wine hover:bg-white">
            <Navigation size={18} /> Get directions
          </a>
        </div>

        <iframe title="VIDME Media location" loading="lazy"
                src={`https://www.google.com/maps?q=${QUERY}&z=15&output=embed`}
                className="mt-10 h-[420px] w-full rounded-3xl border-4 border-blush/40" />
      </div>
    </section>
  );
}