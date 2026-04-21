import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pearl: "var(--pearl)",
        sand: "var(--sand)",
        ivory: "var(--ivory)",
        moss: "var(--moss)",
        ocean: "var(--ocean)",
        ink: "var(--ink)",
        gold: "var(--gold)",
      },
      boxShadow: {
        soft: "0 25px 80px -32px rgba(17, 29, 22, 0.25)",
      },
      backgroundImage: {
        halo:
          "radial-gradient(circle at 20% 10%, rgba(214, 198, 164, 0.35), transparent 35%), radial-gradient(circle at 85% 0%, rgba(79, 122, 124, 0.15), transparent 32%), linear-gradient(140deg, rgba(255, 251, 245, 0.9), rgba(247, 241, 232, 0.8))",
      },
      fontFamily: {
        heading: "var(--font-heading)",
        body: "var(--font-body)",
      },
    },
  },
  plugins: [],
};

export default config;
