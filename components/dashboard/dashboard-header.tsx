"use client";

import { Loader2, RefreshCw, Server } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

interface DashboardHeaderProps {
  loading: boolean;
  onRefresh: () => void;
  disabled?: boolean;
}

export function DashboardHeader({
  loading,
  onRefresh,
  disabled = false,
}: DashboardHeaderProps) {
  const texts = [
    "Real-time Planing Report",
    "Smart Auto Planning",
    "Real-time computer monitoring dashboard",
    "Automotive Design Solutions",
    // "AutoCAD Design Solutions",
    // "Precision Engineering",
    "Automotive Planning",
    // "Innovative Design Solutions",
    // "Future-Ready Engineering",
  ];

  const [textIndex, setTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    // const typingSpeed = 120;
    // const typingSpeed = 120;
    // const pauseDuration = 1200;

    // Typing and deleting speed settings
    const typingSpeed = 120; // Increase = slower typing | Decrease = faster typing
    const deletingSpeed = 120; // Increase = slower deleting | Decrease = faster deleting
    const pauseDuration = 1200; // Time to wait before deleting (milliseconds)

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          // Typing effect
          if (displayText.length < currentText.length) {
            setDisplayText(currentText.substring(0, displayText.length + 1));
          } else {
            // Pause after completing the text
            setTimeout(() => setIsDeleting(true), pauseDuration);
          }
        } else {
          // Deleting effect
          if (displayText.length > 0) {
            setDisplayText(currentText.substring(0, displayText.length - 1));
          } else {
            // Move to the next text
            setIsDeleting(false);
            setTextIndex((prev) => (prev + 1) % texts.length);
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed,
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, textIndex]);

  return (
    <header className="flex flex-col gap-4 rounded-2xl border border-black/10 bg-white p-4 min-h-max text-black shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-black dark:text-white sm:flex-row sm:items-center sm:justify-between">
      {/* Header Title */}
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-black/10 bg-black/8 text-black transition-all duration-300 hover:scale-105 hover:rotate-3 dark:border-white/10 dark:bg-white/8 dark:text-white">
          <Server className="h-6 w-6" />
        </div>

        <div className="min-w-0">
          <h1 className="text-xl font-extrabold tracking-widest inline-block">
            {displayText}

            <span className="animate-blink duration-200 ease-in-out text-gray-500">
              |
            </span>
          </h1>

          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 sm:text-sm">
            Real-time computer monitoring dashboard
          </p>
        </div>
      </div>

      {/* Refresh Button */}
      <Button
        onClick={onRefresh}
        disabled={loading || disabled}
        className="group h-11 w-full gap-2 rounded-xl border border-black bg-black px-5 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-black/80 disabled:opacity-60 dark:border-white dark:bg-white dark:text-black dark:hover:bg-white/85 sm:w-auto"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <RefreshCw className="h-4 w-4 transition-transform duration-500 group-hover:rotate-180" />
        )}

        {loading ? "Scanning..." : "Refresh Scan"}
      </Button>
    </header>
  );
}
