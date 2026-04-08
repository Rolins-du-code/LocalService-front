import type { Config } from "tailwindcss";
import tailwindAnimate from "tailwindcss-animate";
import daisyui from "daisyui";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
      },
    },
  },
  plugins: [
    tailwindAnimate,
    daisyui,
  ],
  // @ts-expect-error daisyui config property is not recognized by Tailwind types
  daisyui: {
    themes: ["light"],
  },
};

export default config;