"use client";

import { useState } from "react";
import { EntryDetail, Category } from "@/types";
import { ChartRow } from "./ChartRow";
import { cn } from "@/lib/utils";

interface ChartTableProps {
  entries: EntryDetail[];
  category: Category;
}

export function ChartTable({ entries, category }: ChartTableProps) {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  
  // Dynamically generate filters based on subtypes present in the data
  const subtypes = Array.from(new Set(entries.map(e => e.subtype)));
  // Capitalize subtypes for the UI
  const formattedSubtypes = subtypes.map(s => s.charAt(0).toUpperCase() + s.slice(1) + "s");
  const filters: string[] = ["All", ...formattedSubtypes];

  const filteredEntries = entries.filter((entry) => {
    if (activeFilter === "All") return true;
    
    // Match the active filter back to the subtype
    const targetSubtype = activeFilter.toLowerCase().slice(0, -1); // e.g. "Songs" -> "song", "Movies" -> "movie"
    // Handle cases where the plural might not just be +s, but for our simple mock data this works.
    
    return entry.subtype === targetSubtype || entry.subtype + "s" === activeFilter.toLowerCase();
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-2 overflow-x-auto border-b border-surface-raised pb-4 hide-scrollbar">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={cn(
              "whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition-colors",
              activeFilter === filter
                ? "bg-text text-bg"
                : "bg-surface text-text-muted hover:bg-surface-raised hover:text-text"
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-[2.5rem_2.5rem_1fr_3.5rem] gap-3 px-2 py-2 md:grid-cols-[3rem_3rem_3.5rem_1fr_5rem_minmax(120px,250px)] md:gap-5 md:px-3 lg:grid-cols-[4rem_4rem_4rem_1fr_6rem_minmax(150px,300px)] lg:px-4">
          <span className="text-center font-mono text-xs uppercase tracking-wider text-text-muted">Rank</span>
          <span className="text-center font-mono text-xs uppercase tracking-wider text-text-muted">Move</span>
          <span className="hidden md:block"></span> {/* Spacer for image */}
          <span className="font-mono text-xs uppercase tracking-wider text-text-muted">Title / Creator</span>
          <span className="text-center font-mono text-xs uppercase tracking-wider text-text-muted">Score</span>
          <span className="hidden text-right font-mono text-xs uppercase tracking-wider text-text-muted md:block">Insight</span>
        </div>
        
        <div className="flex flex-col gap-1">
          {filteredEntries.map((entry, index) => (
            <ChartRow key={entry.id} entry={entry} category={category} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
