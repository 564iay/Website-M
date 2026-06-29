"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#FDFBF8]">
      <motion.div
        animate={{ opacity: [0.3, 1, 0.3], scale: [0.95, 1, 0.95] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="flex flex-col items-center"
      >
        <h1 className="text-4xl font-playfair tracking-widest uppercase font-bold text-[var(--color-primary)] mb-4">
          Monali
        </h1>
        <div className="w-16 h-[1px] bg-[var(--color-accent)]"></div>
      </motion.div>
    </div>
  );
}
