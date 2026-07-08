"use client";

import { motion, Variants } from "framer-motion";
import { TrendingUp, Activity, Zap, Globe, BarChart3, Users, Flame } from "lucide-react";

export default function InsightsPage() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <main className="container mx-auto min-h-screen px-4 py-12 md:px-8">
      <div className="mb-16 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent-gold/30 bg-accent-gold/10 px-4 py-1.5 text-sm font-medium text-accent-gold"
        >
          <Zap className="h-4 w-4" />
          <span>Real-time Analytics Engine</span>
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display text-5xl font-bold tracking-tight text-text md:text-7xl"
        >
          Cultural <span className="bg-gradient-to-r from-accent-gold to-orange-400 bg-clip-text text-transparent">Insights</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg text-text-muted"
        >
          Dive deep into the data powering The Index. Explore macro trends, velocity shifts, and the underlying metrics shaping global culture.
        </motion.p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {/* Metric Card 1 */}
        <motion.div variants={item} className="group relative overflow-hidden rounded-2xl border border-surface-raised bg-surface p-8 transition-all hover:border-accent-gold/50 hover:shadow-[0_0_40px_-10px_rgba(201,168,106,0.15)]">
          <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent-gold/5 blur-3xl transition-all group-hover:bg-accent-gold/20" />
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-gold/10 text-accent-gold">
              <Activity className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-semibold text-text">Global Velocity</h3>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold tracking-tight text-text">24.8M</span>
            <span className="text-sm font-medium text-green-400">+12%</span>
          </div>
          <p className="mt-2 text-sm text-text-muted">Interactions processed per minute across all tracked endpoints.</p>
        </motion.div>

        {/* Metric Card 2 */}
        <motion.div variants={item} className="group relative overflow-hidden rounded-2xl border border-surface-raised bg-surface p-8 transition-all hover:border-blue-500/50 hover:shadow-[0_0_40px_-10px_rgba(59,130,246,0.15)]">
          <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-blue-500/5 blur-3xl transition-all group-hover:bg-blue-500/20" />
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
              <Globe className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-semibold text-text">Market Penetration</h3>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold tracking-tight text-text">142</span>
            <span className="text-sm font-medium text-text-muted">Countries</span>
          </div>
          <p className="mt-2 text-sm text-text-muted">Active geographic regions contributing to momentum data pools.</p>
        </motion.div>

        {/* Metric Card 3 */}
        <motion.div variants={item} className="group relative overflow-hidden rounded-2xl border border-surface-raised bg-surface p-8 transition-all hover:border-purple-500/50 hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.15)]">
          <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-purple-500/5 blur-3xl transition-all group-hover:bg-purple-500/20" />
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400">
              <Flame className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-semibold text-text">Viral Threshold</h3>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold tracking-tight text-text">1.2x</span>
            <span className="text-sm font-medium text-red-400">-0.1x</span>
          </div>
          <p className="mt-2 text-sm text-text-muted">Current multiplier required to trigger a sudden trend alert.</p>
        </motion.div>

        {/* Large Chart Area Placeholder */}
        <motion.div variants={item} className="col-span-1 md:col-span-2 lg:col-span-3">
          <div className="relative flex h-96 w-full flex-col overflow-hidden rounded-2xl border border-surface-raised bg-surface p-8">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg/50" />
            <div className="relative z-10 mb-8 flex items-center justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-text">Cross-Category Momentum Shift</h3>
                <p className="text-sm text-text-muted">Music vs Film engagement share over 30 days</p>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-bg p-1">
                <span className="rounded bg-surface-raised px-3 py-1 text-xs font-medium text-text">30D</span>
                <span className="px-3 py-1 text-xs font-medium text-text-muted transition-colors hover:text-text">90D</span>
                <span className="px-3 py-1 text-xs font-medium text-text-muted transition-colors hover:text-text">1Y</span>
              </div>
            </div>
            
            {/* Mock Chart Visualization using CSS */}
            <div className="relative z-10 flex h-full items-end gap-2 px-4">
              {[40, 45, 30, 50, 60, 55, 70, 65, 80, 75, 90, 85, 100, 95, 85, 70, 75, 60, 65, 50, 40, 45, 55, 60, 70, 75, 85, 90, 95, 100].map((h, i) => (
                <div key={i} className="group relative flex w-full flex-col justify-end">
                  <div 
                    className="w-full rounded-t-sm bg-accent-gold/40 transition-all hover:bg-accent-gold"
                    style={{ height: `${h}%` }}
                  >
                    <div className="absolute -top-10 left-1/2 hidden -translate-x-1/2 rounded bg-bg px-2 py-1 text-xs font-medium text-text shadow-lg group-hover:block border border-surface-raised whitespace-nowrap">
                      Index: {h}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}
