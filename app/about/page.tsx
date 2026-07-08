"use client";

import { motion, Variants } from "framer-motion";
import { Sparkles, LineChart, Target, ShieldCheck, Mail } from "lucide-react";

export default function AboutPage() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <main className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative flex min-h-[60vh] flex-col items-center justify-center px-4 py-24 text-center md:px-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent-gold/20 via-bg to-bg" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-surface-raised bg-surface px-6 py-2 text-sm font-medium text-text-muted shadow-xl"
        >
          <Sparkles className="h-4 w-4 text-accent-gold" />
          <span>The New Standard</span>
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="font-display text-5xl font-extrabold tracking-tighter text-text md:text-8xl"
        >
          Measuring <br />
          <span className="bg-gradient-to-r from-accent-gold via-orange-300 to-accent-gold bg-clip-text text-transparent">Culture</span> in Real-Time.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-8 max-w-3xl text-lg leading-relaxed text-text-muted md:text-xl"
        >
          Traditional charts measure the past, but culture lives in the present. We don't just track what sold the most copies last week; we measure the real-time velocity of cultural phenomena across the globe.
        </motion.p>
      </section>

      {/* Algorithm Section */}
      <section className="container mx-auto px-4 py-24 md:px-8">
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-16 lg:grid-cols-2 lg:gap-24"
        >
          <div className="flex flex-col justify-center">
            <motion.h2 variants={item} className="font-display text-4xl font-bold text-text md:text-5xl">
              The Momentum Engine
            </motion.h2>
            <motion.p variants={item} className="mt-6 text-lg leading-relaxed text-text-muted">
              Our proprietary algorithm calculates a dynamic Momentum Score (0-100) based on a weighted blend of key indicators, ensuring we capture sudden spikes in popularity before they become mainstream news.
            </motion.p>
            <motion.div variants={item} className="mt-8">
              <button className="rounded-lg bg-text px-8 py-4 font-semibold text-bg transition-transform hover:scale-105 active:scale-95">
                Read the Whitepaper
              </button>
            </motion.div>
          </div>

          <div className="flex flex-col gap-4">
            {[
              { title: "Streaming Velocity", weight: "30%", icon: <LineChart className="h-6 w-6" />, color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" },
              { title: "Social Buzz & Virality", weight: "25%", icon: <Target className="h-6 w-6" />, color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20" },
              { title: "Search Interest", weight: "20%", icon: <Sparkles className="h-6 w-6" />, color: "text-accent-gold", bg: "bg-accent-gold/10", border: "border-accent-gold/20" },
              { title: "Traditional Metrics", weight: "15%", icon: <ShieldCheck className="h-6 w-6" />, color: "text-green-400", bg: "bg-green-400/10", border: "border-green-400/20" },
            ].map((metric, i) => (
              <motion.div 
                key={metric.title}
                variants={item}
                className="group flex items-center justify-between rounded-xl border border-surface-raised bg-surface p-6 transition-all hover:-translate-y-1 hover:border-surface-raised hover:shadow-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-full border ${metric.bg} ${metric.color} ${metric.border}`}>
                    {metric.icon}
                  </div>
                  <span className="font-display text-lg font-semibold text-text">{metric.title}</span>
                </div>
                <span className="font-mono text-xl font-bold text-text-muted">{metric.weight}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="border-t border-surface-raised bg-surface/50 py-24">
        <div className="container mx-auto px-4 text-center md:px-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl font-bold text-text"
          >
            Data Should Be Undeniable.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-text-muted"
          >
            We believe that data should be beautiful, accessible, and undeniable. Our design language reflects the confidence we have in our metrics. The Index isn't just a dashboard—it's the new standard for measuring what the world is paying attention to right now.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-12 inline-flex items-center justify-center gap-3 rounded-2xl border border-surface-raised bg-bg p-8 shadow-xl"
          >
            <Mail className="h-8 w-8 text-accent-gold" />
            <div className="text-left">
              <p className="text-sm font-medium text-text-muted">Partner with us</p>
              <a href="mailto:hello@theindex.inc" className="text-xl font-bold text-text hover:text-accent-gold transition-colors">
                hello@theindex.inc
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
