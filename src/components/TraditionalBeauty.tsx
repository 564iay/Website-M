"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";

export default function TraditionalBeauty() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section className="py-24 px-6 md:px-12 bg-[#FDFBF8]" ref={ref}>
      <div className="container mx-auto flex flex-col lg:flex-row items-center gap-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full lg:w-1/2"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/images/pic 3.jpg"
              alt="Traditional Saree"
              width={800}
              height={1000}
              className="w-full h-auto object-cover"
            />
            {/* Elegant overlay border */}
            <div className="absolute inset-4 border border-[var(--color-accent)] opacity-50 rounded-xl pointer-events-none"></div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="w-full lg:w-1/2 flex flex-col justify-center"
        >
          <h2 className="text-4xl md:text-5xl font-playfair mb-6">Traditional Elegance</h2>
          <div className="w-12 h-[2px] bg-[var(--color-accent)] mb-8"></div>
          <p className="text-lg text-[var(--color-text-secondary)] font-poppins font-light leading-relaxed mb-6">
            There is a profound beauty in embracing one&apos;s roots. Wrapped in six yards of absolute grace, 
            the traditional saree reflects more than just cultural heritage—it embodies an inner strength, 
            sophistication, and a timeless charm that transcends generations.
          </p>
          <p className="text-lg text-[var(--color-text-secondary)] font-poppins font-light leading-relaxed">
            Every fold, every drape speaks volumes of an elegance that cannot be manufactured. 
            It is an artistry of poise, carrying the legacy of the past into the brilliance of the present.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
