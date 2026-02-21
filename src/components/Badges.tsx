import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

interface SignalBadgeProps {
  strength: "hot" | "warm" | "cool";
  label?: string;
  className?: string;
}

export function SignalBadge({ strength, label, className }: SignalBadgeProps) {
  const styles = {
    hot: "bg-brand-amber/10 text-brand-amber border-brand-amber/20",
    warm: "bg-brand-blue/10 text-brand-blue border-brand-blue/20",
    cool: "bg-surface-3 text-muted-foreground border-border",
  };
  const dots = {
    hot: "bg-brand-amber",
    warm: "bg-brand-blue",
    cool: "bg-muted-foreground",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium border",
        styles[strength],
        className
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full", dots[strength], strength === "hot" && "animate-pulse")} />
      {label ?? strength.charAt(0).toUpperCase() + strength.slice(1)}
    </span>
  );
}

interface ScoreBadgeProps {
  score: number;
  className?: string;
}

export function ScoreBadge({ score, className }: ScoreBadgeProps) {
  const color =
    score >= 80
      ? "text-brand-green border-brand-green/20 bg-brand-green/10"
      : score >= 60
      ? "text-brand-amber border-brand-amber/20 bg-brand-amber/10"
      : "text-muted-foreground border-border bg-surface-3";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold border font-mono",
        color,
        className
      )}
    >
      {score}
    </span>
  );
}

interface GrowthBadgeProps {
  value: number;
  suffix?: string;
  className?: string;
}

export function GrowthBadge({ value, suffix = "%", className }: GrowthBadgeProps) {
  const positive = value >= 0;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 text-xs font-medium",
        positive ? "text-brand-green" : "text-brand-red",
        className
      )}
    >
      {positive ? (
        <TrendingUp className="w-3 h-3" />
      ) : (
        <TrendingDown className="w-3 h-3" />
      )}
      {positive ? "+" : ""}{value}{suffix}
    </span>
  );
}

interface StageBadgeProps {
  stage: string;
  className?: string;
}

export function StageBadge({ stage, className }: StageBadgeProps) {
  const styles: Record<string, string> = {
    "Pre-Seed": "bg-brand-purple/10 text-brand-purple border-brand-purple/20",
    "Seed": "bg-brand-blue/10 text-brand-blue border-brand-blue/20",
    "Series A": "bg-brand-green/10 text-brand-green border-brand-green/20",
    "Series B": "bg-brand-amber/10 text-brand-amber border-brand-amber/20",
    "Series C+": "bg-brand-red/10 text-brand-red border-brand-red/20",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border uppercase tracking-wide",
        styles[stage] ?? "bg-surface-3 text-muted-foreground border-border",
        className
      )}
    >
      {stage}
    </span>
  );
}
