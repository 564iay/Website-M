"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Introduction() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section className="py-32 px-6 md:px-12 max-w-5xl mx-auto text-center" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-3xl md:text-5xl font-playfair mb-10 leading-snug"
      >
        Elegance is not about being noticed, <br className="hidden md:block" />
        it&apos;s about being remembered.
      </motion.h2>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="w-16 h-[1px] bg-[var(--color-primary)] mx-auto mb-10"
      />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="text-lg md:text-xl text-[var(--color-text-secondary)] font-poppins font-light leading-relaxed max-w-3xl mx-auto"
      >
        Welcome to a curated collection of moments capturing the timeless beauty, 
        grace, and vibrant spirit of Monali. Every photograph tells a story of elegance, 
        confidence, and a radiant smile that lights up the world.
      </motion.p>
    </section>
  );
}
