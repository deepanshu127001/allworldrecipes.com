/** @type {import('tailwindcss').config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/layouts/*.astro",
    "./src/components/*.astro",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: "#171717",
        "primary-foreground": "#ffffff",
        secondary: "#fafafa",
        "secondary-foreground": "#4d4d4d",
        destructive: "#ee0000",
        muted: "#8f8f8f",
        "muted-foreground": "#a1a1a1",
        accent: "#7928ca",
        "accent-foreground": "#ffffff",
      },
      fontFamily: {
        sans: ["Geist", "Arial", "sans-serif"],
        mono: ["Geist Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
    },
  },
  plugins: [],
}