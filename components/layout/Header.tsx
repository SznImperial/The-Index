"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  // Quick helper to determine active category from path
  const isFilm = pathname.includes("/charts/film");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-surface-raised bg-bg/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-display text-2xl font-bold tracking-tight text-text">
              THE INDEX
            </span>
          </Link>

          {/* Category Switcher */}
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
          
          <button className="md:hidden text-text-muted transition-colors hover:text-text">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}
