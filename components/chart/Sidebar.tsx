"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { EntryDetail, Category } from "@/types";
import { MovementBadge } from "@/components/ui/MovementBadge";

interface SidebarProps {
  entries: EntryDetail[];
  category: Category;
}

export function Sidebar({ entries, category }: SidebarProps) {
  // Sort and filter for the different sections
  const risers = [...entries]
    .filter((e) => e.movement === "up")
    .sort((a, b) => b.movementDelta - a.movementDelta)
    .slice(0, 3);
    
  const drops = [...entries]
    .filter((e) => e.movement === "down")
    .sort((a, b) => b.movementDelta - a.movementDelta) // positive deltas
    .slice(0, 3);
    
  const newEntries = [...entries]
    .filter((e) => e.movement === "new")
    .slice(0, 3);

  const sections = [
    { title: "Biggest Risers", data: risers },
    { title: "Biggest Drops", data: drops },
    { title: "New Entries", data: newEntries },
  ];

  return (
    <div className="flex flex-col gap-8 md:sticky md:top-24">
      {sections.map((section) => (
        <div key={section.title} className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-surface-raised pb-2">
            <h3 className="font-display text-lg font-semibold text-text">{section.title}</h3>
            <button className="text-xs font-medium text-text-muted transition-colors hover:text-text">
              View All
            </button>
          </div>
          
          <div className="flex flex-col gap-3">
            {section.data.length > 0 ? (
              section.data.map((entry, index) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link 
                    href={`/charts/${category}/${entry.id}`}
                    className="group flex items-center justify-between gap-3 rounded border border-transparent p-2 transition-colors hover:bg-surface-raised"
                  >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded bg-surface">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img 
                        src={entry.coverArtUrl} 
                        alt={entry.title} 
                        className="h-full w-full object-cover" 
                      />
                    </div>
                    <div className="flex flex-col overflow-hidden">
                      <span className="truncate text-sm font-semibold text-text group-hover:text-accent-gold transition-colors">
                        {entry.title}
                      </span>
                      <span className="truncate text-xs text-text-muted">
                        {entry.creator}
                      </span>
                    </div>
                  </div>
                  <MovementBadge direction={entry.movement} delta={entry.movementDelta} />
                </Link>
                </motion.div>
              ))
            ) : (
              <div className="py-4 text-center text-sm text-text-muted">
                No data this week.
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
