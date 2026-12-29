"use client";

import { AlertTriangle, X, ShieldAlert } from "lucide-react";
import { useState } from "react";

import { Card, CardContent } from "@/components/ui/card";

interface ErrorAlertProps {
  error: string;
}

export function ErrorAlert({ error }: ErrorAlertProps) {
  const [visible, setVisible] = useState(true);

  if (!error || !visible) return null;

  return (
    <div className="animate-in fade-in slide-in-from-top-3 duration-500">
      <Card className="group relative overflow-hidden border border-red-200 bg-linear-to-br from-red-50 via-white to-rose-100 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-red-500/10 dark:border-red-900 dark:from-red-950/50 dark:via-slate-950 dark:to-rose-950/30">
        {/* Background glow */}
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-red-400/10 blur-3xl transition-transform duration-500 group-hover:scale-150" />

        {/* Animated left border */}
        <div className="absolute bottom-0 left-0 top-0 w-1 animate-pulse bg-linear-to-b from-red-400 via-rose-500 to-red-600" />

        <CardContent className="relative flex items-start gap-4 p-4">
          {/* Warning icon */}
          <div className="relative shrink-0">
            <div className="absolute inset-0 animate-ping rounded-xl bg-red-400/20" />

            <div className="relative rounded-xl border border-red-200 bg-red-100 p-3 text-red-600 dark:border-red-800 dark:bg-red-900/50 dark:text-red-400">
              <AlertTriangle className="h-6 w-6 animate-pulse" />
            </div>
          </div>

          {/* Error content */}
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-bold text-red-700 dark:text-red-400">
                Something went wrong
              </h3>

              <span className="rounded-full border border-red-200 bg-red-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-400">
                Error
              </span>
            </div>

            <p className="break-words text-sm leading-relaxed text-red-600 dark:text-red-300">
              {error}
            </p>

            <div className="flex items-center gap-1 pt-2 text-xs text-red-500 dark:text-red-400">
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>Please check your connection or try again.</span>
            </div>
          </div>

          {/* Close button */}
          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Dismiss error"
            className="shrink-0 rounded-lg p-2 text-red-500 transition-all duration-300 hover:rotate-90 hover:bg-red-100 hover:text-red-700 dark:hover:bg-red-900/50"
          >
            <X className="h-4 w-4" />
          </button>
        </CardContent>
      </Card>
    </div>
  );
}
