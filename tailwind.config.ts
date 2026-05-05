import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#071633",
        navy: "#0b1f49",
        electric: "#f59e0b",
        flame: "#f97316",
        steel: "#64748b"
      },
      boxShadow: {
        soft: "0 24px 70px rgba(7, 22, 51, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
