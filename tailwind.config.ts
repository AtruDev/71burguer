import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta 71Burguer (HANDOFF)
        primary: "#C0272D", // Vermelho Burguer
        accent: "#F5A623", // Amarelo Cheddar
        dark: "#1A1A1A", // Carvão
        light: "#F7F4EF", // Off-white
        whatsapp: "#25D366", // Verde WhatsApp
      },
      fontFamily: {
        // Mapeadas para as variáveis injetadas pelo next/font (layout.tsx)
        title: ["var(--font-title)", "sans-serif"], // Bebas Neue
        body: ["var(--font-body)", "sans-serif"], // Inter
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
