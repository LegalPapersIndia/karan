import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const TEXT = "Our mission is to help brands get noticed with honest, sharp and consistent content that turns attention into real business.";

function Word({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">{word}</motion.span>;
}

export default function Mission() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 50%"] });
  const words = TEXT.split(" ");

  return (
    <section className="bg-wine-dark px-5 py-24 md:py-36">
      <p ref={ref} className="mx-auto max-w-5xl text-3xl font-extrabold leading-snug md:text-6xl md:leading-tight">
        {words.map((word, i) => (
          <Word key={i} word={word} progress={scrollYProgress}
                range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </p>
    </section>
  );
}