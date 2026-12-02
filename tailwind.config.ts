import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Host Grotesk Variable"', "system-ui", "sans-serif"],
        heading: ['"Host Grotesk Variable"', "system-ui", "sans-serif"],
        // v3 redesign (see docs/redesign-plan.md)
        grotesk: ['"Host Grotesk Variable"', '"Host Grotesk"', "system-ui", "sans-serif"],
        display: ["Gabarito", '"Arial Black"', "system-ui", "sans-serif"],
      },
      colors: {
        // v3 redesign tokens: light "evidence" sheets, dark "voice" stages, two accents.
        v3: {
          paper: "rgb(var(--v3-paper) / <alpha-value>)",
          ink: "rgb(var(--v3-ink) / <alpha-value>)",
          sheet: "rgb(var(--v3-sheet) / <alpha-value>)",
          label: "rgb(var(--v3-label) / <alpha-value>)",
          hairline: "rgb(var(--v3-hairline) / <alpha-value>)",
          stage: "rgb(var(--v3-stage) / <alpha-value>)",
          card: "rgb(var(--v3-card) / <alpha-value>)",
          mist: "rgb(var(--v3-mist) / <alpha-value>)",
          dim: "rgb(var(--v3-dim) / <alpha-value>)",
          violet: "rgb(var(--v3-violet) / <alpha-value>)",
          "violet-soft": "rgb(var(--v3-violet-soft) / <alpha-value>)",
          red: "rgb(var(--v3-red) / <alpha-value>)",
        },
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
      },
    },
  },
  plugins: [],
} satisfies Config;
