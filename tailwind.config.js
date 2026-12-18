/** @type {import('tailwindcss').Config} */
export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        signal: "rgb(var(--signal) / <alpha-value>)",
        paper: "#ffffff",
        mist: "#f1f1ee",
        ink: "#16150f",
        "ink-muted": "#4a4941",
        "ink-faint": "#66655b",
        rule: "#d6d5ce",
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "Archivo", "sans-serif"],
        serif: ["var(--font-newsreader)", "Newsreader", "serif"],
      },
      fontSize: {
        hero: ["clamp(2.75rem, 5.4vw, 5.25rem)", { lineHeight: "0.98", letterSpacing: "-0.025em" }],
        "page-title": ["clamp(2.5rem, 5vw, 4.5rem)", { lineHeight: "1", letterSpacing: "-0.025em" }],
        section: ["clamp(1.75rem, 3vw, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
        title: ["1.5rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        lead: ["1.3125rem", { lineHeight: "1.45" }],
        body: ["1.0625rem", { lineHeight: "1.6" }],
        reading: ["1.25rem", { lineHeight: "1.65" }],
        meta: ["0.9375rem", { lineHeight: "1.45" }],
      },
    },
  },
  plugins: [],
};
