"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { EntryDetail, Category } from "@/types";
import { MovementBadge } from "@/components/ui/MovementBadge";
import { MomentumScore } from "@/components/ui/MomentumScore";
import { RankNumber } from "@/components/ui/RankNumber";

interface ChartRowProps {
  entry: EntryDetail;
  category: Category;
  index: number;
}

export function ChartRow({ entry, category, index }: ChartRowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
    >
      <Link 
        href={`/charts/${category}/${entry.id}`}
        className="group grid grid-cols-[2.5rem_2.5rem_1fr_3.5rem] items-center gap-3 rounded-lg border border-transparent p-2 transition-all hover:-translate-y-[2px] hover:border-surface-raised hover:bg-surface hover:shadow-lg md:grid-cols-[3rem_3rem_3.5rem_1fr_5rem_minmax(120px,250px)] md:gap-5 md:p-3 lg:grid-cols-[4rem_4rem_4rem_1fr_6rem_minmax(150px,300px)] lg:p-4"
      >
      <div className="flex justify-center text-center">
        <RankNumber rank={entry.rank} size="sm" />
      </div>
      
      <div className="flex justify-center text-center">
        <MovementBadge direction={entry.movement} delta={entry.movementDelta} />
      </div>
      
      <div className="relative hidden h-12 w-12 shrink-0 overflow-hidden rounded bg-surface-raised md:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={entry.coverArtUrl} 
          alt={entry.title} 
          className="h-full w-full object-cover transition-transform group-hover:scale-110" 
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
      
      <div className="flex justify-center">
        <MomentumScore score={entry.momentumScore} size="sm" />
      </div>
      
      <div className="hidden max-w-full text-right text-xs text-text-muted md:block">
        <span className="line-clamp-2">{entry.trendReason}</span>
      </div>
    </Link>
    </motion.div>
  );
}
