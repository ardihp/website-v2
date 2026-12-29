import type { Config } from "tailwindcss";

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    fontFamily: {
      bricolage: ["var(--font-bricolage)"],
      plusJakarta: ["var(--font-plusJakarta)"],
    },
    extend: {
      colors: {
        primary: "#fdfdfd",
        secondary: "#1f4d3a",
        tertiary: "#b91c1c",
      },
      keyframes: {
        "music-audio": { from: { height: "4px" }, to: { height: "10px" } },
        "snow-fall": {
          "0%": { transform: "translate3d(0, -5vh, 0)", opacity: "0" },
          "10%": { opacity: "1" },
          "50%": { transform: "translate3d(var(--snow-drift, 20px), 50vh, 0)" },
          "90%": { opacity: "1" },
          "100%": { transform: "translate3d(0, 105vh, 0)", opacity: "0" },
        },
      },
      animation: {
        "music-audio": "music-audio 0.5s ease-in-out infinite alternate",
        "snow-fall": "snow-fall linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;

export default config;
