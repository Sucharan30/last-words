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
        parsi: {
          indigo: {
            DEFAULT: "#25234A",
            deep: "#1C1A38",
            light: "#353265",
            muted: "#4A467F",
          },
          orange: {
            DEFAULT: "#C66B35",
            hover: "#B05A27",
            light: "#E0834B",
          },
          gold: {
            DEFAULT: "#D8AA55",
            light: "#E8C27B",
            dark: "#B88A35",
          },
          ivory: {
            DEFAULT: "#F8F5ED",
            light: "#FCFAF6",
            dark: "#F0EAD9",
          },
          beige: {
            DEFAULT: "#EDE5D7",
            dark: "#DDD3C0",
          },
        },
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        cinzel: ["Cinzel", "Georgia", "serif"],
      },
      boxShadow: {
        'warm': '0 10px 30px -10px rgba(37, 35, 74, 0.1)',
        'warm-lg': '0 20px 40px -15px rgba(37, 35, 74, 0.15)',
        'gold-glow': '0 0 25px rgba(216, 170, 85, 0.25)',
      },
    },
  },
  plugins: [],
};
export default config;
