"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Quick helper to determine active category from path
  const isFilm = pathname.includes("/charts/film");

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-surface-raised bg-bg/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2" onClick={closeMenu}>
            <span className="font-display text-2xl font-bold tracking-tight text-text">
              THE INDEX
            </span>
          </Link>

          {/* Desktop Category Switcher */}
          <div className="hidden items-center rounded-full bg-surface p-1 md:flex">
            <Link
              href="/charts/music"
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                !isFilm ? "bg-text text-bg shadow-sm" : "text-text-muted hover:text-text"
              )}
            >
              Music
            </Link>
            <Link
              href="/charts/film"
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                isFilm ? "bg-text text-bg shadow-sm" : "text-text-muted hover:text-text"
              )}
            >
              Film
            </Link>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          <Link href="/insights" className="text-sm font-medium text-text-muted transition-colors hover:text-text">
            Insights
          </Link>
          <Link href="/news" className="text-sm font-medium text-text-muted transition-colors hover:text-text">
            News
          </Link>
          <Link href="/about" className="text-sm font-medium text-text-muted transition-colors hover:text-text">
            About
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="text-text-muted transition-colors hover:text-text">
            <Search className="h-5 w-5" />
            <span className="sr-only">Search</span>
          </button>
          
          <button className="hidden items-center gap-2 rounded-full border border-surface-raised bg-surface px-4 py-1.5 text-sm font-medium transition-colors hover:bg-surface-raised md:flex">
            <User className="h-4 w-4" />
            <span>Sign In</span>
          </button>
          
          <button 
            className="text-text-muted transition-colors hover:text-text md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute left-0 top-16 flex w-full flex-col overflow-hidden bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-8 p-6">
              <div className="flex flex-col gap-4">
                <span className="font-mono text-xs uppercase tracking-widest text-text-muted">Charts</span>
                <Link href="/charts/music" onClick={closeMenu} className="font-display text-3xl font-bold text-text">
                  Music
                </Link>
                <Link href="/charts/film" onClick={closeMenu} className="font-display text-3xl font-bold text-text">
                  Film
                </Link>
              </div>

              <div className="h-px w-full bg-surface-raised" />

              <div className="flex flex-col gap-4">
                <span className="font-mono text-xs uppercase tracking-widest text-text-muted">Platform</span>
                <Link href="/insights" onClick={closeMenu} className="font-display text-2xl font-semibold text-text">
                  Insights
                </Link>
                <Link href="/news" onClick={closeMenu} className="font-display text-2xl font-semibold text-text">
                  News
                </Link>
                <Link href="/about" onClick={closeMenu} className="font-display text-2xl font-semibold text-text">
                  About
                </Link>
              </div>
              
              <div className="mt-8 flex justify-center">
                <button className="flex w-full items-center justify-center gap-2 rounded-full border border-surface-raised bg-surface px-4 py-3 text-sm font-medium transition-colors hover:bg-surface-raised">
                  <User className="h-4 w-4" />
                  <span>Sign In</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
