// import { useRef } from "react";
// import { motion, useScroll, useTransform } from "framer-motion";

// const TEXT = "Our mission is to help brands get noticed with honest, sharp and consistent content that turns attention into real business.";

// function Word({ word, progress, range }) {
//   const opacity = useTransform(progress, range, [0.15, 1]);
//   return <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">{word}</motion.span>;
// }

// export default function Mission() {
//   const ref = useRef(null);
//   const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 50%"] });
//   const words = TEXT.split(" ");

//   return (
//     <section className="bg-wine-dark px-5 py-24 md:py-36">
//       <p ref={ref} className="mx-auto max-w-5xl text-3xl font-extrabold leading-snug md:text-6xl md:leading-tight">
//         {words.map((word, i) => (
//           <Word key={i} word={word} progress={scrollYProgress}
//                 range={[i / words.length, (i + 1) / words.length]} />
//         ))}
//       </p>
//     </section>
//   );
// }




import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Aperture } from "lucide-react";

const TEXT = "Our mission is to help brands get noticed with honest, sharp and consistent content that turns attention into real business.";
const HIGHLIGHT = ["noticed", "honest", "sharp", "consistent", "business"];

const PHOTOS = [
  { src: "/images/product.png", pos: "left-[3%] top-16", rotate: -10, move: [80, -120] },
  { src: "/images/ugc.png", pos: "right-[4%] top-24", rotate: 9, move: [160, -80] },
  { src: "/images/content.png", pos: "bottom-12 left-[8%]", rotate: 7, move: [120, -40] },
  { src: "/images/realestate.png", pos: "bottom-16 right-[7%]", rotate: -8, move: [60, -160] },
];

function Word({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const scaleX = useTransform(progress, range, [0, 1]);
  const marked = HIGHLIGHT.includes(word.replace(/[^a-z]/gi, ""));

  return (
    <motion.span style={{ opacity }} className="relative mr-[0.25em] inline-block">
      {marked && (
        <motion.span style={{ scaleX }}
                     className="absolute -inset-x-1 bottom-1 top-2 origin-left -rotate-1 rounded-md bg-blush" />
      )}
      <span className={`relative ${marked ? "text-wine" : ""}`}>{word}</span>
    </motion.span>
  );
}

function Photo({ photo, progress }) {
  const y = useTransform(progress, [0, 1], photo.move);
  return (
    <motion.img src={photo.src} alt="" style={{ y, rotate: photo.rotate }}
                className={`absolute hidden w-36 rounded-2xl border-4 border-blush/70 object-cover shadow-2xl aspect-[4/5] lg:block xl:w-44 ${photo.pos}`} />
  );
}

export default function Mission() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const { scrollYProgress: textProgress } = useScroll({ target: textRef, offset: ["start 85%", "end 50%"] });
  const spin = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const words = TEXT.split(" ");

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-wine-dark px-5 py-28 md:py-48">
      <motion.div aria-hidden="true" style={{ rotate: spin }}
                  className="absolute inset-0 m-auto h-[600px] w-[600px] text-blush/5">
        <Aperture className="h-full w-full" strokeWidth={0.5} />
      </motion.div>

      {PHOTOS.map((photo) => (
        <Photo key={photo.src} photo={photo} progress={scrollYProgress} />
      ))}

      <div className="relative mx-auto max-w-3xl text-center">
        <h2 className="mb-8 text-2xl font-bold text-blush">Our mission</h2>
        <p ref={textRef} className="text-3xl font-extrabold leading-snug md:text-5xl md:leading-snug">
          {words.map((word, i) => (
            <Word key={i} word={word} progress={textProgress}
                  range={[i / words.length, (i + 1) / words.length]} />
          ))}
        </p>
      </div>
    </section>
  );
}