/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
              colors: {
          terminal: {
            bg: "#2a2a2a",
            surface: "#333333",
            border: "#444444",
            text: "#f5f5f5",
            "text-dim": "#cccccc",
            accent: "#77BEF0",
            "accent-dim": "#5a9bd8",
            warning: "#FFCB61",
            error: "#EA5B6F",
            success: "#77BEF0",
            info: "#FF894F",
            primary: "#77BEF0",
            secondary: "#FFCB61",
            retro1: "#77BEF0",
            retro2: "#FFCB61",
            retro3: "#FF894F",
            retro4: "#EA5B6F",
          },
        },
      fontFamily: {
        mono: ["JetBrains Mono", "Fira Code", "Consolas", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        glow: "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        glow: {
          "0%": { boxShadow: "0 0 5px #00ff00" },
          "100%": { boxShadow: "0 0 20px #00ff00, 0 0 30px #00ff00" },
        },
      },
    },
  },
  plugins: [],
};
