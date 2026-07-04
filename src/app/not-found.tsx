"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="glass-card rounded-2xl p-8 md:p-12"
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent">
          <AlertTriangle size={28} />
        </div>
        <h1 className="font-display text-4xl font-bold text-white md:text-6xl">
          404
        </h1>
        <p className="mt-4 text-lg text-text-secondary">
          This page doesn&apos;t exist in the current payload.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black transition-shadow hover:shadow-[0_0_24px_rgba(245,158,11,0.35)]"
        >
          <Home size={16} /> Back to home
        </Link>
      </motion.div>
    </div>
  );
}
