import { ReactNode, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface MetricCardProps {
  title: string;
  value: number;
  unit: string;
  icon: ReactNode;
  trend?: number;
  tooltip?: string;
  financial?: string;
  delay?: number;
}

export function MetricCard({
  title,
  value,
  unit,
  icon,
  trend,
  tooltip,
  financial,
  delay = 0,
}: MetricCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 1500;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, isVisible]);

  return (
    <div
      className={cn(
        "metric-card group relative overflow-hidden",
        isVisible ? "animate-fade-in-up" : "opacity-0",
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
          {tooltip && (
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="p-1.5 rounded-full hover:bg-foreground/10 transition-colors">
                  <Info className="h-4 w-4 text-foreground/50" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="left" className="max-w-[200px]">
                <p>{tooltip}</p>
              </TooltipContent>
            </Tooltip>
          )}
        </div>

        <h3 className="text-sm font-medium text-foreground/70 mb-1">{title}</h3>

        <div className="flex items-end gap-2">
          <span className="text-3xl font-bold text-foreground tabular-nums">
            {displayValue.toLocaleString()}
          </span>
          <span className="text-foreground/60 mb-1">{unit}</span>
        </div>

        {financial && (
          <div className="text text-primary mt-1 font-semibold">
            {financial}
          </div>
        )}

        {trend !== undefined && (
          <div
            className={cn(
              "flex items-center gap-1 mt-3 text-sm font-medium",
              trend >= 0 ? "text-green-400" : "text-red-400",
            )}
          >
            {trend >= 0 ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
            <span>{Math.abs(trend)}% from last month</span>
          </div>
        )}
      </div>
    </div>
  );
}
