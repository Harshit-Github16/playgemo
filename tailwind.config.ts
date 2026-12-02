import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        nilo: {
          DEFAULT: "#58F287",
          night: "#090D0C",
          night2: "#0E1611",
          night3: "#151D18",
          night4: "#24382A",
          card: "#0E1611",
          cardHover: "#151D18",
          accent: "#58F287",
          accentHi: "#8DFFAF",
          accentDeep: "#16692F",
          discord: "#5865F2",
          ink: "#F5F8F5",
          ink2: "#B6C4BA",
          muted: "#8E9E94",
        },
        matt: {
          950: "#08090d", // Deepest matte black
          900: "#0d0e14", // Surface matte black
          850: "#12141c", // Card background
          800: "#181a24", // Raised surface
          border: "rgba(255, 255, 255, 0.08)",
          glass: "rgba(18, 20, 28, 0.70)",
          glassHover: "rgba(28, 32, 46, 0.85)",
        },
        gemo: {
          DEFAULT: "#02fe02",
          neon: "#02fe02",
          lime: "#22c55e",
          glow: "rgba(2, 254, 2, 0.45)",
          muted: "rgba(2, 254, 2, 0.12)",
        },
        cyber: {
          emerald: "#10b981",
          teal: "#14b8a6",
          cyan: "#06b6d4",
          amber: "#f59e0b",
        },
      },
      backgroundImage: {
        'grid-pattern': "radial-gradient(circle, rgba(255, 255, 255, 0.06) 1px, transparent 1px)",
        'radial-glow': "radial-gradient(circle at 50% 0%, rgba(2, 254, 2, 0.18) 0%, transparent 65%)",
      },
    },
  },
  plugins: [],
};
export default config;
