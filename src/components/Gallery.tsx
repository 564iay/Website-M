"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PhotoProvider, PhotoView } from "react-photo-view";
import { useInView } from "react-intersection-observer";

const images = [
  { src: "/images/pic 1.jpg", alt: "Monali Portrait" },
  { src: "/images/pic 2.jpg", alt: "Graceful Moments" },
  { src: "/images/pic 3.jpg", alt: "Traditional Beauty" },
  { src: "/images/pic 4.jpg", alt: "Elegant Pose" },
  { src: "/images/pic 5.jpg", alt: "Beautiful Smile" },
  { src: "/images/pic 6.jpg", alt: "Timeless Elegance" },
];

export default function Gallery() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="gallery" className="py-24 px-6 md:px-12 bg-white" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair mb-4">Featured Collection</h2>
          <p className="text-[var(--color-text-secondary)] font-cormorant italic text-xl">
            A glimpse into timeless beauty
          </p>
        </motion.div>

        <PhotoProvider
          speed={() => 300}
          maskOpacity={0.9}
          className="font-poppins"
        >
          <div className="masonry-grid">
            {images.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="masonry-item relative overflow-hidden rounded-xl cursor-pointer group"
              >
                <PhotoView src={img.src}>
                  <div className="relative w-full h-auto overflow-hidden">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={800}
                      height={1000}
                      className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                    <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.1)] group-hover:shadow-[inset_0_0_30px_var(--color-accent)] transition-shadow duration-500 opacity-0 group-hover:opacity-100 mix-blend-overlay" />
                  </div>
                </PhotoView>
              </motion.div>
            ))}
          </div>
        </PhotoProvider>
      </div>
    </section>
  );
}
