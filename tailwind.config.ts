import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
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
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
          text: "hsl(var(--accent-text))",
          light: "hsl(var(--accent-light))",
        },
        navy: {
          DEFAULT: "hsl(var(--navy))",
          foreground: "hsl(var(--navy-foreground))",
        },
        indigo: {
          DEFAULT: "hsl(var(--indigo))",
          foreground: "hsl(var(--indigo-foreground))",
          text: "hsl(var(--indigo-text))",
          light: "hsl(var(--indigo-light))",
        },
        teal: {
          DEFAULT: "hsl(var(--teal))",
          foreground: "hsl(var(--teal-foreground))",
          light: "hsl(var(--teal-light))",
          text: "hsl(var(--teal-text))",
          vivid: "hsl(var(--teal-vivid))",
        },
        purple: {
          DEFAULT: "hsl(var(--purple))",
          foreground: "hsl(var(--purple-foreground))",
          light: "hsl(var(--purple-light))",
          text: "hsl(var(--purple-text))",
        },
        "light-blue": "hsl(var(--light-blue))",
        blue: {
          DEFAULT: "hsl(var(--blue))",
          foreground: "hsl(var(--blue-foreground))",
          text: "hsl(var(--blue-text))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
} satisfies Config;
