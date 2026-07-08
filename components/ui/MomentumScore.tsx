"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface MomentumScoreProps {
  score: number;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export function MomentumScore({ score, className, size = "md" }: MomentumScoreProps) {
  const [isMounted, setIsMounted] = useState(false);
  
  // Spring animation for counting up
  const animatedScore = useSpring(0, {
    stiffness: 100,
    damping: 30,
    mass: 1,
    restDelta: 0.001
  });

  // Display the rounded value
  const displayScore = useTransform(animatedScore, (latest) => Math.round(latest));

  useEffect(() => {
    setIsMounted(true);
    // Set the target score after a tiny delay for mount animation to feel right
    const timeout = setTimeout(() => {
      animatedScore.set(score);
    }, 100);
    return () => clearTimeout(timeout);
  }, [score, animatedScore]);

  const sizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-2xl",
    xl: "text-5xl md:text-7xl",
  };

  return (
    <div className={cn("font-mono font-bold tracking-tight text-text", sizeClasses[size], className)}>
      {isMounted ? (
        <motion.span>{displayScore}</motion.span>
      ) : (
        <span>0</span> // Fallback before hydration
      )}
    </div>
  );
}
