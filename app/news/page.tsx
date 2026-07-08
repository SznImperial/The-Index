"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock, ChevronRight } from "lucide-react";

export default function NewsPage() {
  const articles = [
    {
      tag: "Methodology",
      tagColor: "text-accent-gold bg-accent-gold/10",
      date: "July 8, 2026",
      title: "How we measure TikTok & Shorts velocity in 2026",
      excerpt: "With short-form video discovery completely replacing traditional radio for Gen Z and Gen Alpha, we've updated our momentum algorithm to more heavily weight initial velocity over sustained but stagnant streaming counts.",
      featured: true,
      imageBg: "bg-accent-gold/20"
    },
    {
      tag: "Industry",
      tagColor: "text-blue-400 bg-blue-500/10",
      date: "June 24, 2026",
      title: "The Great Box Office Resurgence: Why theaters are booming again",
      excerpt: "After years of streaming dominance, theatrical releases are seeing a massive resurgence. We break down the data behind the sudden spike in cinematic momentum scores.",
      featured: false,
      imageBg: "bg-blue-500/20"
    },
    {
      tag: "Feature",
      tagColor: "text-purple-400 bg-purple-500/10",
      date: "June 12, 2026",
      title: "Introducing The Index: Film Category",
      excerpt: "By popular demand, we are expanding our tracking beyond music. The Index now supports multi-category momentum scoring, starting with Film and TV.",
      featured: false,
      imageBg: "bg-purple-500/20"
    },
    {
      tag: "Report",
      tagColor: "text-green-400 bg-green-500/10",
      date: "May 30, 2026",
      title: "Q2 2026 Global Momentum Report",
      excerpt: "A comprehensive look at the artists, creators, and franchises that dominated the cultural conversation in the second quarter of the year.",
      featured: false,
      imageBg: "bg-green-500/20"
    }
  ];

  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="border-b border-surface-raised bg-surface/30 px-4 py-16 md:px-8">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-display text-5xl font-bold tracking-tight text-text md:text-7xl">
              Editorial <span className="text-text-muted">&</span> News
            </h1>
            <p className="mt-6 max-w-2xl text-xl text-text-muted">
              Deep dives into the data, methodology updates, and industry analysis from The Index research team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section className="container mx-auto max-w-6xl px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, i) => (
            <motion.article 
              key={article.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border border-surface-raised bg-surface transition-all hover:-translate-y-1 hover:border-surface-raised hover:shadow-2xl ${
                article.featured ? "md:col-span-2 lg:col-span-2" : "col-span-1"
              }`}
            >
              {/* Image Placeholder */}
              <div className={`relative w-full overflow-hidden ${article.featured ? 'h-64 md:h-80' : 'h-48'}`}>
                <div className={`absolute inset-0 ${article.imageBg} transition-transform duration-700 group-hover:scale-105`} />
                <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest ${article.tagColor}`}>
                    {article.tag}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <div className="mb-4 flex items-center gap-2 text-xs font-medium text-text-muted">
                  <Clock className="h-4 w-4" />
                  <time>{article.date}</time>
                </div>
                <h2 className={`font-display font-bold text-text transition-colors group-hover:text-accent-gold ${
                  article.featured ? 'text-2xl md:text-4xl' : 'text-xl'
                }`}>
                  {article.title}
                </h2>
                <p className="mt-4 line-clamp-3 flex-1 text-sm leading-relaxed text-text-muted md:text-base">
                  {article.excerpt}
                </p>
                <div className="mt-8 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-text transition-colors group-hover:text-accent-gold">
                  Read Article
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
              
              {/* Subtle hover glow */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </motion.article>
          ))}
        </div>
        
        <div className="mt-12 flex justify-center">
          <button className="rounded-full border border-surface-raised bg-surface px-8 py-3 text-sm font-semibold text-text transition-all hover:bg-surface-raised hover:text-accent-gold">
            Load More Articles
          </button>
        </div>
      </section>
    </main>
  );
}
