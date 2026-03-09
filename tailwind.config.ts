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
        primary: "#003A8F",
        secondary: "#0F172A",
        accent: "#F59E0B",
        highlight: "#06B6D4",
        light: "#F5F7FA",
        dark: "#111827",
      },
    },
  },
  plugins: [],
};
export default config;
