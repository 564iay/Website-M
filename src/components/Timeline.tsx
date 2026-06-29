"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import clsx from "clsx";

const moments = [
  {
    year: "Aura",
    title: "The Silent Confidence",
    description: "An unspoken grace that fills the room, demanding attention without asking for it.",
  },
  {
    year: "Smile",
    title: "Radiant Joy",
    description: "A simple smile that has the power to light up the darkest of days.",
  },
  {
    year: "Style",
    title: "Effortless Elegance",
    description: "Whether in a beautiful saree or modern wear, elegance remains a constant companion.",
  },
  {
    year: "Spirit",
    title: "Unbreakable Spirit",
    description: "A fierce and resilient soul, beautifully masked by a soft and gentle demeanor.",
  },
];

export default function Timeline() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="moments" className="py-24 px-6 md:px-12 bg-[#FDFBF8]" ref={ref}>
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-playfair mb-4">Defining Traits</h2>
          <p className="text-[var(--color-text-secondary)] font-cormorant italic text-xl">
            The qualities that make her unique
          </p>
        </motion.div>

        <div className="relative border-l border-[var(--color-accent)]/30 ml-4 md:ml-1/2 md:translate-x-[calc(50%-1px)]">
          {moments.map((moment, index) => (
            <TimelineItem key={index} moment={moment} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ moment, index }: { moment: { year: string, title: string, description: string }, index: number }) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className="mb-12 relative flex items-center w-full">
      {/* Node */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="absolute -left-[5px] w-3 h-3 rounded-full bg-[var(--color-primary)] ring-4 ring-[#FDFBF8] z-10"
      ></motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 30 : -30 }}
        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? 30 : -30 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={clsx(
          "w-[calc(100%-2rem)] md:w-[calc(50%-3rem)] ml-8 md:ml-0 glass-panel p-6 rounded-2xl relative",
          isEven ? "md:mr-[calc(50%+3rem)] text-left md:text-right" : "md:ml-[calc(50%+3rem)] text-left"
        )}
      >
        <span className="text-[var(--color-accent)] font-cormorant italic text-lg font-semibold block mb-2">
          {moment.year}
        </span>
        <h3 className="text-2xl font-playfair font-bold mb-3">{moment.title}</h3>
        <p className="text-[var(--color-text-secondary)] font-poppins text-sm leading-relaxed">
          {moment.description}
        </p>
      </motion.div>
    </div>
  );
}
