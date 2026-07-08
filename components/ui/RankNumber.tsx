import { cn } from "@/lib/utils";

interface RankNumberProps {
  rank: number;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export function RankNumber({ rank, className, size = "md" }: RankNumberProps) {
  const sizeClasses = {
    sm: "text-lg md:text-xl",
    md: "text-2xl md:text-3xl",
    lg: "text-4xl md:text-5xl",
    xl: "text-6xl md:text-8xl",
  };

  return (
    <div className={cn("font-display font-medium tabular-nums text-text", sizeClasses[size], className)}>
      {rank}
    </div>
  );
}
