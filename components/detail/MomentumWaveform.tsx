"use client";

import { motion } from "framer-motion";
import { EntryDetail, MomentumBreakdown } from "@/types";

interface MomentumWaveformProps {
  entry: EntryDetail;
}

export function MomentumWaveform({ entry }: MomentumWaveformProps) {
  const breakdown = entry.breakdown;
  const labels = entry.breakdownLabels;
  
  const categories: (keyof MomentumBreakdown)[] = ["primary", "secondary", "social", "sales", "discovery"];
  
  return (
    <div className="flex flex-col gap-6 rounded-xl border border-surface-raised bg-surface p-6 md:p-8">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-semibold text-text">Momentum Breakdown</h2>
        <span className="font-mono text-sm text-text-muted">Total: {entry.momentumScore}/100</span>
      </div>
      
      <div className="flex flex-col gap-6">
        {categories.map((key) => {
          const value = breakdown[key];
          const label = labels[key];
          
          return (
            <div key={key} className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-text-muted">{label}</span>
                <span className="font-mono text-accent-gold">{value}/25</span>
              </div>
              
              <div className="flex h-8 gap-[2px] overflow-hidden rounded bg-bg p-1">
                {Array.from({ length: 25 }).map((_, i) => {
                  const isActive = i < value;
                  // For the waveform effect, vary the height of active bars slightly, 
                  // but keep them full height if inactive just with low opacity
                  const height = isActive ? `${50 + Math.random() * 50}%` : '20%';
                  
                  return (
                    <motion.div
                      key={i}
                      initial={{ height: '0%' }}
                      whileInView={{ height }}
                      viewport={{ once: true }}
                      transition={{ 
                        delay: i * 0.02, 
                        type: "spring", 
                        stiffness: 300, 
                        damping: 20 
                      }}
                      className={`w-full rounded-sm ${isActive ? 'bg-accent-gold' : 'bg-surface-raised'}`}
                      style={{ 
                        transformOrigin: 'bottom' 
                      }}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
