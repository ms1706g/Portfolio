import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(220 22% 7%)",
        foreground: "hsl(210 24% 94%)",
        muted: "hsl(221 16% 18%)",
        "muted-foreground": "hsl(215 13% 67%)",
        border: "hsl(220 14% 22%)",
        card: "hsl(220 20% 10% / 0.78)",
        primary: "hsl(172 72% 47%)",
        secondary: "hsl(31 88% 62%)",
        accent: "hsl(255 72% 70%)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "Arial", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 35px hsl(172 72% 47% / 0.15)",
      },
    },
  },
  plugins: [animate],
};

export default config;
