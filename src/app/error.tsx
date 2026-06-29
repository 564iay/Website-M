"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Optionally log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFBF8] text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full glass-panel p-10 rounded-2xl shadow-xl"
      >
        <h2 className="text-3xl font-playfair text-[var(--color-primary)] mb-4">Something went wrong</h2>
        <p className="text-[var(--color-text-secondary)] font-poppins text-sm leading-relaxed mb-8">
          An unexpected error occurred while loading this page. 
        </p>
        <button
          onClick={() => reset()}
          className="px-8 py-3 bg-[var(--color-primary)] hover:bg-[var(--color-accent)] text-white font-poppins text-sm rounded-full transition-colors shadow-md"
        >
          Try again
        </button>
      </motion.div>
    </div>
  );
}
