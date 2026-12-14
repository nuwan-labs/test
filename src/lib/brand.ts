// Single source of truth for the brand. "Ratha" is a working name: රථ = vehicle (Sinhala), ரதம் = chariot (Tamil).
// Trademark and domain checks are still open — renaming means editing this file and the dictionaries.
export const brand = {
  name: "Ratha",
  wordmark: "ratha",
  native: { si: "රථ", ta: "ரதம்" },
  colors: {
    tea: "#0f7356", // Tea 60 — interactive (brand-600)
    teaShell: "#031c15", // Tea 100 — UI shell (brand-950)
    marigold: "#f7b52c", // Marigold 40 (accent-400)
    graphite: "#f3f5f4", // Graphite 10 — background
    red: "#c8312a", // Lanka red 60
  },
} as const;
