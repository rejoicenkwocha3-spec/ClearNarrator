import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f7f6f2", paper2: "#f0eeea", ink: "#171514", mute: "#6d6a66",
        brand: "#2f6fed", brandDark: "#2459c9", pink: "#f4a9cf", lime: "#dfe073",
        forest: "#26772f", tan: "#ddd3c6", navy: "#2b2fb8",
      },
      fontFamily: {
        sans: ['"Helvetica Neue"', "Inter", "ui-sans-serif", "system-ui", "Arial", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
