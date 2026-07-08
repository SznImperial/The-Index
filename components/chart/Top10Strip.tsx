"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { EntryDetail, Category } from "@/types";
import { MovementBadge } from "@/components/ui/MovementBadge";
import { MomentumScore } from "@/components/ui/MomentumScore";
import { RankNumber } from "@/components/ui/RankNumber";

interface Top10StripProps {
  entries: EntryDetail[];
  category: Category;
}

export function Top10Strip({ entries, category }: Top10StripProps) {
  const top10 = entries.slice(0, 10);

  return (
    <div className="w-full border-b border-surface-raised bg-bg py-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold text-text">Top 10 Momentum</h2>
        </div>
        
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbar">
          {top10.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05, type: "spring", stiffness: 260, damping: 20 }}
              className="w-72 shrink-0 snap-start"
            >
              <Link 
                href={`/charts/${category}/${entry.id}`}
                className="group relative flex h-full flex-col gap-3 rounded-xl border border-surface-raised bg-surface p-4 transition-all hover:-translate-y-1 hover:border-accent-gold/50 hover:bg-surface-raised hover:shadow-[0_8px_24px_-12px_rgba(201,168,106,0.2)]"
              >
              <div className="flex items-start justify-between">
                <RankNumber rank={entry.rank} size="md" className="text-accent-gold" />
                <MovementBadge direction={entry.movement} delta={entry.movementDelta} />
              </div>
              
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded bg-surface-raised shadow-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={entry.coverArtUrl} 
                    alt={entry.title} 
                    className="h-full w-full object-cover transition-transform group-hover:scale-105" 
                  />
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="truncate font-body font-semibold text-text group-hover:text-accent-gold transition-colors">
                    {entry.title}
                  </span>
                  <span className="truncate text-sm text-text-muted">
                    {entry.creator}
                  </span>
                </div>
              </div>
              
              <div className="mt-2 flex items-center justify-between border-t border-surface-raised/50 pt-3">
                <div className="flex flex-col">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                    Momentum
                  </span>
                  <MomentumScore score={entry.momentumScore} size="md" className="text-accent-gold" />
                </div>
                <p className="max-w-[120px] text-right text-xs text-text-muted line-clamp-2">
                  {entry.trendReason}
                </p>
              </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
