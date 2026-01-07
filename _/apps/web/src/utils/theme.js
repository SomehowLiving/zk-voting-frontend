"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export const themes = {
  light: {
    name: "light",

    /* Backgrounds */
    bg: "#f8fafc", // App background (soft, not white)
    bgSecondary: "#ffffff", // Cards / panels
    bgTertiary: "#f1f5f9", // Hover / subtle sections

    /* Brand / Accent */
    primary: "#2563eb", // Calm blue (buttons, links)
    secondary: "#64748b", // Muted slate
    accent: "#38bdf8", // Light sky highlight (use sparingly)
    success: "#16a34a",

    /* Text */
    text: "#0f172a", // Main text (not pure black)
    textSecondary: "#475569", // Secondary text
    textTertiary: "#94a3b8", // Placeholder / disabled

    /* Borders */
    border: "#e2e8f0",
    borderSecondary: "#cbd5e1",

    /* Glassmorphism */
    glass: "rgba(255, 255, 255, 0.7)",
    glassBorder: "rgba(15, 23, 42, 0.06)",
  },
};

export const useTheme = create(
  persist(
    (set) => ({
      theme: "light",
      toggleTheme: () => set({ theme: "light" }), // Light only
      setTheme: () => set({ theme: "light" }),
    }),
    {
      name: "zk-vote-theme",
    }
  )
);

export function getTheme(themeName) {
  return themes.light; // Always return light theme
}