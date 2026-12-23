import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

const REELS = [
  { title: "UGC Ad", video: "/videos/reel1.mp4", poster: "/images/ugc.png" },
  { title: "Product Shoot", video: "/videos/reel2.mp4", poster: "/images/product.png" },
  { title: "Real Estate", video: "/videos/reel3.mp4", poster: "/images/realestate.png" },
  { title: "Content Reel", video: "/videos/reel4.mp4", poster: "/images/content.png" },
  { title: "Personal Brand", video: "/videos/reel5.mp4", poster: "/images/branding.png" },
];

const TILTS = [-6, -3, 0, 3, 6];

function ReelCard({ reel, index, soundOn, onToggle }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.6 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (inView && !reduceMotion) video.play().catch(() => {});
    else video.pause();
  }, [inView, reduceMotion]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 120, x: (2 - index) * 90, rotate: 0 }}
      whileInView={{ opacity: 1, y: Math.abs(index - 2) * 22, x: 0, rotate: TILTS[index] }}
      whileHover={{ rotate: 0, scale: 1.07, zIndex: 10 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 90, damping: 14 }}
      className="relative w-[70%] shrink-0 snap-center sm:w-64 md:w-auto"
    >
      <motion.div animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 4, delay: index * 0.4, repeat: Infinity, ease: "easeInOut" }}>
        <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] border-4 border-white bg-wine-dark shadow-xl shadow-wine/30">
          <video ref={ref} src={reel.video} poster={reel.poster} muted={!soundOn}
                 loop playsInline preload="none" controls={reduceMotion}
                 className="h-full w-full object-cover" />
          <button onClick={onToggle} aria-label={soundOn ? "Mute video" : "Unmute video"}
                  className="absolute right-3 top-3 rounded-full bg-black/50 p-2.5 text-white backdrop-blur">
            {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        </div>
        <p className="mt-4 text-center font-bold">{reel.title}</p>
      </motion.div>
    </motion.div>
  );
}

export default function Reels() {
  const [sound, setSound] = useState(null);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const textX = useTransform(scrollYProgress, [0, 1], ["10%", "-40%"]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#efdfdf] py-16 text-wine md:py-28">
      <motion.p aria-hidden="true" style={{ x: textX }}
                className="pointer-events-none absolute top-24 whitespace-nowrap text-[22vw] font-extrabold leading-none text-wine/5">
        REELS REELS REELS
      </motion.p>

      <motion.div aria-hidden="true" animate={{ x: [0, 80, 0], y: [0, 40, 0] }}
                  transition={{ duration: 12, repeat: Infinity }}
                  className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/70 blur-3xl" />
      <motion.div aria-hidden="true" animate={{ x: [0, -90, 0], y: [0, -50, 0] }}
                  transition={{ duration: 14, repeat: Infinity }}
                  className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-wine/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5">
        <h2 className="text-center text-4xl font-extrabold tracking-tight md:text-6xl">Frames in motion</h2>
        <p className="mt-4 text-center text-wine/70">A look at the kind of videos we create.</p>

        <div className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto py-6 md:mt-12 md:grid md:grid-cols-5 md:overflow-visible">
          {REELS.map((reel, i) => (
            <ReelCard key={reel.video} reel={reel} index={i} soundOn={sound === i}
                      onToggle={() => setSound(sound === i ? null : i)} />
          ))}
        </div>
      </div>
    </section>
  );
}