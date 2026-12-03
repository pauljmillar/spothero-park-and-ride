import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sh: { blue: "var(--sh-blue)", "blue-hover": "var(--sh-blue-hover)", slate9: "var(--sh-slate-900)", slate5: "var(--sh-slate-500)", border: "var(--sh-border)", soft: "var(--sh-bg-soft)" },
        ub: { g600: "var(--ub-gray-600)", g500: "var(--ub-gray-500)", g100: "var(--ub-gray-100)", border: "var(--ub-border)", pos: "var(--ub-positive)", posbg: "var(--ub-positive-bg)", accent: "var(--ub-accent)" },
      },
      fontFamily: { sh: ["var(--font-sh)", "system-ui", "sans-serif"], ub: ["var(--font-ub)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
