"use client";

import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="bg-paper-50 min-h-[80vh] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="text-center px-4"
      >
        <h1 className="text-5xl md:text-7xl font-extralight tracking-[0.3em] text-ink-900 mb-8">
          PROCHA
        </h1>
        <p className="text-sm text-ink-500 tracking-wide italic max-w-sm mx-auto leading-relaxed">
          Black ink, white paper, occasional blood.
        </p>
      </motion.div>
    </div>
  );
}
