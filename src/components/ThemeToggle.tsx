"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type ThemeMode = "light" | "dark";

function subscribe(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const handleSystemChange = (event: MediaQueryListEvent) => {
    try {
      const stored = localStorage.getItem("theme");
      if (stored === "light" || stored === "dark") return;
    } catch {
      // Ignore storage restrictions
    }
    document.documentElement.classList.toggle("dark", event.matches);
    document.documentElement.style.colorScheme = event.matches
      ? "dark"
      : "light";
    callback();
  };

  window.addEventListener("theme-change", callback);
  mediaQuery.addEventListener("change", handleSystemChange);
  return () => {
    window.removeEventListener("theme-change", callback);
    mediaQuery.removeEventListener("change", handleSystemChange);
  };
}

function getSnapshot(): ThemeMode {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot(): ThemeMode | null {
  return null;
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleTheme = () => {
    const currentIsDark = document.documentElement.classList.contains("dark");
    const next: ThemeMode = currentIsDark ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage restrictions
    }
    window.dispatchEvent(new Event("theme-change"));
  };

  const label =
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="btn-secondary h-9 w-9 p-0 shrink-0 cursor-pointer"
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
