"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFBF8] text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center justify-center"
      >
        <h1 className="text-8xl md:text-9xl font-playfair text-[var(--color-primary)] mb-4 opacity-20">404</h1>
        <h2 className="text-3xl font-playfair mb-4 -mt-16 z-10">Page Not Found</h2>
        <p className="text-[var(--color-text-secondary)] font-poppins text-sm leading-relaxed mb-8 max-w-sm">
          The moment you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="px-8 py-3 bg-[var(--color-primary)] hover:bg-[var(--color-accent)] text-white font-poppins text-sm rounded-full transition-colors shadow-md z-10"
        >
          Return Home
        </Link>
      </motion.div>
    </div>
  );
}
