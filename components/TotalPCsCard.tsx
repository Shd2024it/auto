"use client";

import { useEffect, useState } from "react";
import {
  Monitor,
  MonitorCheck,
  MonitorX,
  FileText,
  Activity,
  ArrowUpRight,
  Gauge,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

type StatsCardProps = {
  title: string;
  value: number;
  subtitle: string;
  type: "total" | "online" | "offline" | "files" | "average";
};

const styles = {
  total: {
    gradient:
      "from-[#FFF9D2] via-[#FFEBCC] to-[#BFDDF0] dark:from-[#0F3040] dark:via-[#464858] dark:to-[#0F3040]",
    border: "border-[#8CC0EB]/60 dark:border-[#D99B7F]/40",
    glow: "bg-[#8CC0EB]/40 dark:bg-[#D99B7F]/20",
    text: "text-[#245477] dark:text-[#FFF9D2]",
    iconBg: "bg-[#BFDDF0]/70 dark:bg-[#464858]",
    badge:
      "bg-[#BFDDF0]/70 text-[#245477] dark:bg-[#A56F63]/30 dark:text-[#D99B7F]",
    line: "from-[#BFDDF0] via-[#8CC0EB] to-[#0F3040]",
  },

  online: {
    gradient:
      "from-[#FFF9D2] via-[#FFEBCC] to-[#BFDDF0] dark:from-[#0F3040] dark:via-[#464858] dark:to-[#0F3040]",
    border: "border-[#8CC0EB]/60 dark:border-[#8CC0EB]/30",
    glow: "bg-[#8CC0EB]/40 dark:bg-[#8CC0EB]/20",
    text: "text-[#245477] dark:text-[#FFF9D2]",
    iconBg: "bg-[#BFDDF0]/70 dark:bg-[#464858]",
    badge:
      "bg-[#BFDDF0]/70 text-[#245477] dark:bg-[#464858] dark:text-[#8CC0EB]",
    line: "from-[#BFDDF0] via-[#8CC0EB] to-[#0F3040]",
  },

  offline: {
    gradient:
      "from-[#FFEBCC] via-[#FFF9D2] to-[#D99B7F]/30 dark:from-[#464858] dark:via-[#0F3040] dark:to-[#A56F63]/30",
    border: "border-[#D99B7F]/60 dark:border-[#A56F63]/50",
    glow: "bg-[#D99B7F]/40 dark:bg-[#A56F63]/30",
    text: "text-[#A56F63] dark:text-[#D99B7F]",
    iconBg: "bg-[#FFEBCC] dark:bg-[#464858]",
    badge:
      "bg-[#FFEBCC] text-[#A56F63] dark:bg-[#A56F63]/30 dark:text-[#D99B7F]",
    line: "from-[#FFEBCC] via-[#D99B7F] to-[#A56F63]",
  },

  files: {
    gradient:
      "from-[#FFF9D2] via-[#FFEBCC] to-[#D99B7F]/30 dark:from-[#0F3040] dark:via-[#464858] dark:to-[#A56F63]/40",
    border: "border-[#D99B7F]/60 dark:border-[#D99B7F]/40",
    glow: "bg-[#D99B7F]/40 dark:bg-[#A56F63]/30",
    text: "text-[#A56F63] dark:text-[#D99B7F]",
    iconBg: "bg-[#FFEBCC] dark:bg-[#464858]",
    badge:
      "bg-[#FFEBCC] text-[#A56F63] dark:bg-[#A56F63]/30 dark:text-[#D99B7F]",
    line: "from-[#FFEBCC] via-[#D99B7F] to-[#A56F63]",
  },
  average: {
    gradient:
      "from-[#FFF9D2] via-[#BFDDF0] to-[#FFEBCC] dark:from-[#0F3040] dark:via-[#464858] dark:to-[#0F3040]",
    border: "border-[#8CC0EB]/60 dark:border-[#8CC0EB]/30",
    glow: "bg-[#8CC0EB]/40 dark:bg-[#8CC0EB]/20",
    text: "text-[#245477] dark:text-[#FFF9D2]",
    iconBg: "bg-[#BFDDF0]/70 dark:bg-[#464858]",
    badge:
      "bg-[#BFDDF0]/70 text-[#245477] dark:bg-[#464858] dark:text-[#8CC0EB]",
    line: "from-[#BFDDF0] via-[#8CC0EB] to-[#0F3040]",
  },
};

const icons = {
  total: Monitor,
  online: MonitorCheck,
  offline: MonitorX,
  files: FileText,
  average: Gauge,
};

export function StatsCard({ title, value, subtitle, type }: StatsCardProps) {
  const [count, setCount] = useState(0);

  const style = styles[type];
  const Icon = icons[type];

  useEffect(() => {
    let animationFrame = 0;
    let startTime: number | null = null;

    const duration = 1200;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);

      setCount(Math.round(eased * Math.max(0, value)));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [value]);

  return (
    <Card className="group relative h-40 min-w-0 overflow-hidden rounded-2xl border border-black/10 bg-white text-black shadow-sm backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg dark:border-white/10 dark:bg-black dark:text-white">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-black/[0.04] blur-3xl transition-transform duration-700 group-hover:scale-150 dark:bg-white/[0.05]" />

      <div className="pointer-events-none absolute -bottom-10 -left-8 h-24 w-24 rounded-full bg-black/[0.03] blur-3xl dark:bg-white/[0.04]" />

      <CardContent className="relative flex h-full flex-col justify-between p-3 sm:p-4">
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-500" />

              <p className="truncate text-xs font-bold text-black/70 dark:text-white/60 sm:text-sm">
                {title}
              </p>
            </div>

            {/* Counter */}
            <h2 className="mt-2 break-words text-2xl font-extrabold tracking-tight text-black tabular-nums transition-transform duration-500 group-hover:scale-105 group-hover:origin-left dark:text-white sm:text-3xl">
              {count.toLocaleString("en-IN")}
            </h2>
          </div>

          {/* Icon */}
          <div className="relative shrink-0">
            <div className="absolute inset-0 rounded-xl bg-primary/20 opacity-5 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative rounded-xl border border-black/10 bg-black/[0.04] p-2 text-black transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 dark:border-white/10 dark:bg-white/[0.08] dark:text-white">
              <Icon size={20} />
            </div>

            {/* Activity Indicator */}
            <div className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-white dark:border-black">
              <Activity size={9} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex min-w-0 items-center justify-between gap-2 border-t border-black pt-2 dark:border-white mt-2">
          <span className="max-w-[85%] truncate rounded-full border border-black/10 bg-black/[0.04] px-2 py-1 text-[10px] font-semibold text-black/70 dark:border-white/10 dark:bg-white/[0.08] dark:text-white/70 sm:text-xs">
            {subtitle}
          </span>

          <ArrowUpRight className="h-4 w-4 shrink-0 text-black transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 dark:text-white" />
        </div>

        {/* Animated Bottom Line */}
        <div className="absolute -bottom-4 left-0 h-1 w-full overflow-hidden bg-primary/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-primary via-primary/60 to-primary/20 shadow-[0_0_15px_3px_hsl(var(--primary)/0.6)] transition-transform duration-700 ease-out group-hover:scale-x-100" />
          
        </div>
      </CardContent>
    </Card>
  );
}
