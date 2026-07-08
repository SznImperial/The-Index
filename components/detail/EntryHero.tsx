"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { EntryDetail } from "@/types";
import { RankNumber } from "@/components/ui/RankNumber";
import { MovementBadge } from "@/components/ui/MovementBadge";
import { MomentumScore } from "@/components/ui/MomentumScore";

interface EntryHeroProps {
  entry: EntryDetail;
}

export function EntryHero({ entry }: EntryHeroProps) {
  return (
    <div className="relative border-b border-surface-raised bg-surface pt-8 pb-12">
      <div className="container mx-auto px-4 md:px-8">
        <Link 
          href={`/charts/${entry.category}`}
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-text-muted transition-colors hover:text-text"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {entry.category === "music" ? "Music" : "Film"} Chart
        </Link>
        
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col gap-6 md:flex-row md:items-end"
          >
            <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded-lg bg-surface-raised shadow-2xl md:h-64 md:w-64">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <motion.img 
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
                src={entry.coverArtUrl} 
                alt={entry.title} 
                className="h-full w-full object-cover" 
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-accent-gold">
                {entry.subtype}
              </span>
              <h1 className="font-display text-4xl font-bold tracking-tight text-text md:text-6xl lg:text-7xl">
                {entry.title}
              </h1>
              <p className="text-xl text-text-muted md:text-2xl">
                {entry.creator}
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="flex items-end gap-8 rounded-xl border border-surface-raised bg-bg p-6 shadow-sm"
          >
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs uppercase tracking-wider text-text-muted">Rank</span>
              <div className="flex items-center gap-4">
                <RankNumber rank={entry.rank} size="xl" className="text-text" />
                <MovementBadge direction={entry.movement} delta={entry.movementDelta} className="text-lg" />
              </div>
            </div>
            
            <div className="h-16 w-px bg-surface-raised" />
            
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs uppercase tracking-wider text-text-muted">Momentum</span>
              <MomentumScore score={entry.momentumScore} size="xl" className="text-accent-gold" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
