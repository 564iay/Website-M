"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function VideoSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="video" className="py-24 px-6 md:px-12 bg-[#111111]" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair text-[#FDFBF8] mb-4">Cinematic Moments</h2>
          <p className="text-white/60 font-cormorant italic text-xl">
            A motion portrait of grace
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(212,175,55,0.15)] group"
        >
          <div className="absolute inset-0 rounded-3xl border border-white/10 group-hover:border-[var(--color-accent)] transition-colors duration-700 pointer-events-none z-10"></div>
          <video
            controls
            playsInline
            preload="metadata"
            title="Cinematic Moments Video"
            aria-label="Cinematic Moments Video"
            className="w-full h-auto rounded-3xl outline-none"
            poster="/images/pic 1.jpg"
          >
            <source src="/video/vid.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </motion.div>
      </div>
    </section>
  );
}
