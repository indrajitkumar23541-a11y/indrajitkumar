"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface ThemeToggleProps {
  variant?: "dark" | "auto";
}

export function ThemeToggle({ variant = "dark" }: ThemeToggleProps) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";

  const isAutoLight = variant === "auto" && !isDark;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to editorial studio theme" : "Switch to full dark theme"}
      title={isDark ? "Switch to editorial studio theme" : "Switch to full dark theme"}
      className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49A6C] ${
        isAutoLight
          ? "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--accent)]"
          : "border-white/15 bg-white/[0.04] text-[var(--dark-text)] hover:border-[#C49A6C]/60"
      }`}
    >
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-full transition-colors ${
          !isDark
            ? isAutoLight
              ? "bg-[#C49A6C]/20 text-[#9C7248]"
              : "bg-white/12 text-[#C49A6C]"
            : "text-white/50"
        }`}
      >
        <Sun className="h-3 w-3" />
      </span>
      <span
        className={`h-3 w-px ${isAutoLight ? "bg-[var(--border-strong)]" : "bg-white/15"}`}
        aria-hidden="true"
      />
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-full transition-colors ${
          isDark
            ? "bg-white/12 text-[#C49A6C]"
            : isAutoLight
            ? "text-[var(--text-secondary)]"
            : "text-white/60"
        }`}
      >
        <Moon className="h-3 w-3" />
      </span>
    </button>
  );
}
