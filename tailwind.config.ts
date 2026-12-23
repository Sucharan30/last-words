import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        heritage: {
          beige: "#F5E9D7",
          "beige-dark": "#E8D5B5",
          orange: "#E8731A",
          "orange-hover": "#CC6112",
          red: "#A62B1F",
          "red-dark": "#872016",
          gold: "#C9A227",
          "gold-soft": "#DFC46D",
          charcoal: "#1E1E1E",
          overlay: "#2A2A2A",
        },
      },
      fontFamily: {
        serif: ["var(--font-garamond)", "EB Garamond", "Georgia", "serif"],
        display: ["var(--font-oswald)", "Oswald", "Arial Narrow", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        warm: "0 10px 30px -10px rgba(30, 30, 30, 0.12)",
        "warm-lg": "0 20px 40px -15px rgba(30, 30, 30, 0.18)",
        "gold-glow": "0 0 24px rgba(201, 162, 39, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
