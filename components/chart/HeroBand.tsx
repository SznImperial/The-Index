"use client";

import { motion } from "framer-motion";
import { Category } from "@/types";

interface HeroBandProps {
  category?: Category;
}

export function HeroBand({ category = "music" }: HeroBandProps) {
  const currentDate = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="relative overflow-hidden border-b border-surface-raised bg-surface py-12 md:py-16">
      <div className="container relative z-10 mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <span className="flex h-2 w-2 rounded-full bg-rise shadow-[0_0_8px_rgba(63,182,140,0.8)] animate-pulse" />
              <span className="font-mono text-xs font-semibold tracking-widest text-text-muted uppercase">
                Live Data
              </span>
            </div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display text-4xl font-extrabold tracking-tight text-text sm:text-5xl md:text-7xl lg:text-8xl"
            >
              THE INDEX 100
            </motion.h1>
            <p className="max-w-xl text-lg text-text-muted md:text-xl">
              The definitive real-time momentum chart. Tracking the true velocity of the world's biggest tracks.
            </p>
          </div>

          <div className="mt-4 flex flex-col gap-1 md:mt-0 md:text-right">
            <span className="font-mono text-sm text-text-muted uppercase tracking-widest">
              Week of
            </span>
            <span className="font-display text-2xl font-medium text-accent-gold">
              {currentDate}
            </span>
          </div>
        </div>
      </div>

      {/* Audio-native gold waveform motif */}
      <div className="absolute -bottom-8 left-0 flex w-[200%] gap-1 opacity-20 md:w-full">
        {Array.from({ length: 150 }).map((_, i) => (
          <motion.div
            key={i}
            className="w-1 bg-accent-gold rounded-t-sm"
            initial={{ height: 10 }}
            animate={{ 
              height: [10, Math.random() * 80 + 20, 10] 
            }}
            transition={{
              repeat: Infinity,
              duration: Math.random() * 2 + 2,
              ease: "easeInOut",
              delay: Math.random() * -5,
            }}
          />
        ))}
      </div>
    </div>
  );
}
