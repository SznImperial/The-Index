"use client";

import { motion } from "framer-motion";
import { ArrowUp, ArrowDown, Minus, Sparkles } from "lucide-react";
import { MovementDirection } from "@/types";
import { cn } from "@/lib/utils";

interface MovementBadgeProps {
  direction: MovementDirection;
  delta?: number;
  className?: string;
}

export function MovementBadge({ direction, delta, className }: MovementBadgeProps) {
  const isUp = direction === "up";
  const isDown = direction === "down";
  const isNew = direction === "new";
  const isFlat = direction === "flat";

  return (
    <motion.div
      initial={{ y: 5, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 20, 
        mass: 0.8 
      }}
      className={cn(
        "flex items-center gap-1 font-mono text-sm font-medium",
        isUp && "text-rise",
        isDown && "text-drop",
        isNew && "text-accent-gold",
        isFlat && "text-text-muted",
        className
      )}
    >
      {isUp && <ArrowUp className="h-4 w-4" strokeWidth={3} />}
      {isDown && <ArrowDown className="h-4 w-4" strokeWidth={3} />}
      {isFlat && <Minus className="h-4 w-4" strokeWidth={3} />}
      {isNew && <Sparkles className="h-4 w-4" strokeWidth={2.5} />}
      
      {/* Show delta if there is one, or 'NEW' for new entries */}
      {isNew ? (
        <span className="text-xs uppercase tracking-wider">NEW</span>
      ) : delta && delta > 0 ? (
        <span>{delta}</span>
      ) : null}
    </motion.div>
  );
}
