import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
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
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        earth: {
          primary1: "#B25344", // Rich terracotta red
          primary2: "#394052", // Deep slate blue
          primary3: "#BEA261", // Golden sand (main primary)
          primary4: "#C1CDD8", // Light ice blue
          secondary1: "#CB7F2F", // Warm amber
          secondary2: "#746C45", // Forest green-brown (main secondary)
          secondary3: "#F6FFF5", // Fresh ice white
          secondary4: "#593959", // Deep plum
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "letter-rotation": {
          "0%": { transform: "rotateY(0deg)" },
          "50%": { transform: "rotateY(180deg)" },
          "100%": { transform: "rotateY(360deg)" },
        },
        "hover-glow": {
          "0%, 100%": { 
            boxShadow: "0 0 20px rgba(190, 162, 97, 0.4), 0 0 40px rgba(190, 162, 97, 0.2)",
          },
          "50%": { 
            boxShadow: "0 0 30px rgba(190, 162, 97, 0.6), 0 0 60px rgba(190, 162, 97, 0.3)",
          },
        },
        "lift-hover": {
          "0%, 100%": { 
            transform: "translateY(0px)",
            boxShadow: "0 15px 35px rgba(0, 0, 0, 0.15)",
          },
          "50%": { 
            transform: "translateY(-3px)",
            boxShadow: "0 20px 45px rgba(0, 0, 0, 0.25)",
          },
        },
        "gallery-float": {
          "0%, 100%": { 
            transform: "translateY(0px) scale(1)",
          },
          "50%": { 
            transform: "translateY(-8px) scale(1.01)",
          },
        },
        "stagger-in": {
          "0%": { 
            opacity: "0",
            transform: "translateY(20px) scale(0.9)",
          },
          "100%": { 
            opacity: "1",
            transform: "translateY(0px) scale(1)",
          },
        },
        "slide-in-from-bottom-4": {
          "0%": { 
            opacity: "0",
            transform: "translateY(16px)",
          },
          "100%": { 
            opacity: "1",
            transform: "translateY(0px)",
          },
        },
        "slide-in-from-bottom-2": {
          "0%": { 
            opacity: "0",
            transform: "translateY(8px)",
          },
          "100%": { 
            opacity: "1",
            transform: "translateY(0px)",
          },
        },
        "zoom-in": {
          "0%": { 
            opacity: "0",
            transform: "scale(0.95)",
          },
          "100%": { 
            opacity: "1",
            transform: "scale(1)",
          },
        },
        "fade-in": {
          "0%": { 
            opacity: "0",
          },
          "100%": { 
            opacity: "1",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "float": "float 6s ease-in-out infinite",
        "letter-rotation": "letter-rotation 0.8s ease-in-out",
        "hover-glow": "hover-glow 2s ease-in-out infinite",
        "lift-hover": "lift-hover 2.5s ease-in-out infinite",
        "gallery-float": "gallery-float 8s ease-in-out infinite",
        "stagger-in": "stagger-in 0.8s ease-out forwards",
        "slide-in-from-bottom-4": "slide-in-from-bottom-4 0.7s ease-out forwards",
        "slide-in-from-bottom-2": "slide-in-from-bottom-2 0.6s ease-out forwards",
        "zoom-in": "zoom-in 0.7s ease-out forwards",
        "fade-in": "fade-in 0.7s ease-out forwards",
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "serif"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
