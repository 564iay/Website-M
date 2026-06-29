"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const details = [
  { title: "Grace", desc: "Moving through life with a gentle strength." },
  { title: "Smile", desc: "A warmth that captivates and comforts." },
  { title: "Traditional Beauty", desc: "Rooted in culture, blooming with elegance." },
  { title: "Confidence", desc: "Owning every moment with quiet certainty." },
  { title: "Elegance", desc: "A timeless quality that needs no translation." },
];

export default function DetailsCards() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-white" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair mb-4">Little Details</h2>
          <p className="text-[var(--color-text-secondary)] font-cormorant italic text-xl">
            The essence of Monali
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {details.map((detail, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#FDFBF8] border border-[var(--color-borders)] p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-[var(--color-accent)] transition-all duration-300 group"
            >
              <h3 className="text-2xl font-playfair mb-3 text-[var(--color-primary)] group-hover:text-[var(--color-accent)] transition-colors">
                {detail.title}
              </h3>
              <p className="text-[var(--color-text-secondary)] font-poppins text-sm leading-relaxed">
                {detail.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
