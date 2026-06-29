"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Quote } from "lucide-react";

const quotes = [
  "Beauty begins the moment kindness shines.",
  "Some smiles stay forever.",
  "Elegance is timeless."
];

export default function Quotes() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="quotes" className="py-24 bg-[#111111] text-[#FDFBF8] relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10 pointer-events-none flex justify-center items-center">
        <Quote size={400} className="text-[var(--color-accent)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row gap-8 justify-center items-stretch">
        {quotes.map((quote, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="flex-1 glass-panel border border-white/10 rounded-2xl p-10 flex flex-col items-center justify-center text-center group hover:bg-white/10 transition-colors duration-500"
          >
            <Quote size={32} className="text-[var(--color-accent)] mb-6 opacity-50 group-hover:opacity-100 transition-opacity" />
            <p className="text-2xl md:text-3xl font-cormorant italic leading-relaxed">
              &quot;{quote}&quot;
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
