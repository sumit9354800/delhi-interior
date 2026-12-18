import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        linen: "#F4EFE8",
        bone: "#FBF8F3",
        ink: "#1C1A17",
        // Bronze is 3.2:1 on linen: use it for large type, lines and dark sections.
        // "bronze-deep" is the same hue darkened to pass WCAG AA for small text.
        bronze: { DEFAULT: "#A8804F", deep: "#7A5A33", light: "#C9A679" },
        olive: "#6E6A4F",
        oak: "#1A1613",
        hairline: "#DDD3C5",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        hero: ["clamp(3.1rem, 9.2vw, 10rem)", { lineHeight: "0.9", letterSpacing: "-0.025em" }],
        display: ["clamp(2.75rem, 7vw, 7.5rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        title: ["clamp(2.25rem, 4.6vw, 4.75rem)", { lineHeight: "1.02", letterSpacing: "-0.015em" }],
        statement: ["clamp(1.9rem, 4vw, 4.1rem)", { lineHeight: "1.12", letterSpacing: "-0.012em" }],
        sub: ["clamp(1.5rem, 2.2vw, 2.25rem)", { lineHeight: "1.2", letterSpacing: "-0.005em" }],
      },
      letterSpacing: { label: "0.25em" },
      transitionTimingFunction: { silk: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
} satisfies Config;
