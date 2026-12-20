import typography from "@tailwindcss/typography";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        paper: "var(--color-paper)",
        surface: "var(--color-surface)",
        navy: "var(--color-navy)",
        "navy-raised": "var(--color-navy-raised)",
        ink: "var(--color-ink)",
        muted: "var(--color-muted)",
        border: "var(--color-border)",
        cobalt: "var(--color-cobalt)",
        lilac: "var(--color-lilac)",
        "lilac-soft": "var(--color-lilac-soft)",
        "on-navy": "var(--color-on-navy)",
        "on-navy-muted": "var(--color-on-navy-muted)",
        "code-surface": "var(--color-code-surface)",
        "inline-code": "var(--color-inline-code)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      fontSize: {
        display: [
          "var(--text-display)",
          { lineHeight: "var(--line-height-heading)" },
        ],
        h2: ["var(--text-h2)", { lineHeight: "var(--line-height-heading)" }],
        h3: ["var(--text-h3)", { lineHeight: "var(--line-height-heading)" }],
        body: ["var(--text-body)", { lineHeight: "var(--line-height-body)" }],
        small: ["var(--text-small)", { lineHeight: "var(--line-height-body)" }],
        "mono-label": [
          "var(--text-mono-label)",
          { lineHeight: "var(--line-height-heading)", letterSpacing: "0.08em" },
        ],
      },
      lineHeight: {
        body: "var(--line-height-body)",
        heading: "var(--line-height-heading)",
      },
      maxWidth: {
        container: "var(--container-max)",
        measure: "var(--measure)",
      },
      spacing: {
        gutter: "var(--gutter)",
        "header-height": "var(--header-height)",
      },
      borderRadius: {
        card: "var(--radius-card)",
      },
      borderWidth: {
        DEFAULT: "var(--border-width)",
      },
    },
  },
  plugins: [typography],
};
