"use client";

import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

function getSystemScheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getEffectiveScheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  const meta = document.querySelector('meta[name="color-scheme"]');
  const content = meta?.getAttribute("content");
  if (content === "light" || content === "dark") return content;
  return getSystemScheme();
}

export function ThemeToggle() {
  const [scheme, setScheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setScheme(getEffectiveScheme());

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = () => setScheme(getEffectiveScheme());
    mq.addEventListener("change", onSystemChange);

    const onStorage = (e: StorageEvent) => {
      if (e.key === "color-scheme") {
        const meta = document.querySelector('meta[name="color-scheme"]');
        meta?.setAttribute("content", e.newValue === "light" || e.newValue === "dark" ? e.newValue : "light dark");
        setScheme(getEffectiveScheme());
      }
    };
    window.addEventListener("storage", onStorage);

    return () => {
      mq.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const current = getEffectiveScheme();
    const target: "light" | "dark" = current === "light" ? "dark" : "light";
    const system = getSystemScheme();

    const applyUpdate = () => {
      try {
        if (target === system) {
          localStorage.removeItem("color-scheme");
        } else {
          localStorage.setItem("color-scheme", target);
        }
      } catch {
        // Ignore storage restrictions while still updating current page
      }

      const meta = document.querySelector('meta[name="color-scheme"]');
      meta?.setAttribute("content", target === system ? "light dark" : target);
      setScheme(target);
    };

    const rect = e.currentTarget.getBoundingClientRect();
    document.documentElement.style.setProperty("--vt-x", `${rect.left + rect.width / 2}px`);
    document.documentElement.style.setProperty("--vt-y", `${rect.top + rect.height / 2}px`);
    document.documentElement.setAttribute("data-vt", "theme");

    if (typeof document.startViewTransition === "function") {
      const vt = document.startViewTransition(applyUpdate);
      vt.finished.finally(() => {
        document.documentElement.removeAttribute("data-vt");
      });
    } else {
      document.documentElement.removeAttribute("data-vt");
      applyUpdate();
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={mounted && scheme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      title={mounted && scheme === "dark" ? "Warm Newsprint (Light)" : "Midnight Folio (Dark)"}
      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors"
      style={{
        backgroundColor: "var(--folio-surface)",
        borderColor: "var(--folio-border)",
        color: "var(--folio-text)",
      }}
    >
      {mounted && scheme === "dark" ? (
        <Sun className="w-3.5 h-3.5" aria-hidden="true" />
      ) : (
        <Moon className="w-3.5 h-3.5" aria-hidden="true" />
      )}
      <span className="hidden sm:inline">{mounted && scheme === "dark" ? "Light" : "Dark"}</span>
    </button>
  );
}
