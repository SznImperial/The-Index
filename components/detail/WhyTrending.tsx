import { Flame } from "lucide-react";
import { EntryDetail } from "@/types";

interface WhyTrendingProps {
  entry: EntryDetail;
}

export function WhyTrending({ entry }: WhyTrendingProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-surface-raised bg-surface p-6">
      <div className="flex items-center gap-2">
        <Flame className="h-5 w-5 text-accent-gold" />
        <h3 className="font-display text-lg font-semibold text-text">Why it's trending</h3>
      </div>
      
      <p className="text-sm leading-relaxed text-text-muted">
        {entry.whyTrending}
      </p>
      
      <div className="mt-2 border-t border-surface-raised pt-4">
        <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
          Trending Since
        </span>
        <p className="mt-1 font-medium text-text">
          {new Date(entry.trendingSince).toLocaleDateString('en-US', { 
            month: 'long', 
            day: 'numeric', 
            year: 'numeric' 
          })}
        </p>
      </div>
    </div>
  );
}
