export const DESIGN_TOKENS = {
  colors: {
    primary: {
      light: "#3b82f6", // Blue
      DEFAULT: "#2563eb",
      dark: "#60a5fa",
    },
    secondary: {
      light: "#6366f1", // Indigo
      DEFAULT: "#4f46e5",
      dark: "#818cf8",
    },
    accent: {
      light: "#8b5cf6", // Purple
      DEFAULT: "#7c3aed",
      dark: "#a78bfa",
    },
    lightTheme: {
      bgMain: "#ffffff",
      bgSurface: "#f8f9fa",
      bgCard: "#ffffff",
      textPrimary: "#0f172a",
      textSecondary: "#475569",
      textMuted: "#64748b",
      border: "#e2e8f0",
      shadow: "0 4px 20px -2px rgba(0, 0, 0, 0.05)",
    },
    darkTheme: {
      bgMain: "#0b0f19",
      bgSurface: "#111827",
      bgCard: "rgba(17, 24, 39, 0.6)",
      textPrimary: "#f8fafc",
      textSecondary: "#94a3b8",
      textMuted: "#64748b",
      border: "rgba(255, 255, 255, 0.08)",
      shadow: "0 10px 30px -5px rgba(0, 0, 0, 0.3)",
    },
  },

  fonts: {
    heading: "var(--font-heading), Space Grotesk, sans-serif",
    body: "var(--font-sans), Inter, sans-serif",
  },

  spacingGrid: 8, // 8px spacing system multiplier

  motionVariants: {
    fadeInUp: {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
    },
    scaleIn: {
      hidden: { opacity: 0, scale: 0.95 },
      visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: "easeOut" } },
    },
    staggerContainer: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.1,
        },
      },
    },
  },
};
