"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { PhotoProvider, PhotoView } from "react-photo-view";
import { useInView } from "react-intersection-observer";
import clsx from "clsx";

const categories = ["All", "Portrait", "Traditional", "Favorites"];

const galleryData = [
  { src: "/images/pic 1.jpg", category: "Portrait" },
  { src: "/images/pic 2.jpg", category: "Favorites" },
  { src: "/images/pic 3.jpg", category: "Traditional" },
  { src: "/images/pic 4.jpg", category: "Portrait" },
  { src: "/images/pic 5.jpg", category: "Favorites" },
  { src: "/images/pic 6.jpg", category: "Traditional" },
];

export default function FilteredGallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const filteredImages = activeCategory === "All" 
    ? galleryData 
    : galleryData.filter(img => img.category === activeCategory);

  return (
    <section className="py-24 px-6 md:px-12 bg-[#FDFBF8]" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-playfair mb-8">The Collection</h2>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={clsx(
                  "px-6 py-2 rounded-full font-poppins text-sm transition-all duration-300",
                  activeCategory === category 
                    ? "bg-[var(--color-primary)] text-white shadow-md" 
                    : "bg-white text-[var(--color-text-secondary)] hover:bg-[var(--color-accent)] hover:text-white border border-[var(--color-borders)]"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <PhotoProvider speed={() => 300} maskOpacity={0.9}>
          <motion.div 
            layout 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredImages.map((img) => (
                <motion.div
                  key={img.src}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5 }}
                  className="relative aspect-[4/5] rounded-xl overflow-hidden cursor-pointer group shadow-sm hover:shadow-2xl"
                >
                  <PhotoView src={img.src}>
                    <div className="w-full h-full relative">
                      <Image
                        src={img.src}
                        alt={img.category}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                    </div>
                  </PhotoView>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </PhotoProvider>
      </div>
    </section>
  );
}
