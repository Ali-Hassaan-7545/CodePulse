/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0d1117",
        panel: "#161b22",
        border: "#30363d",
        text: "#c9d1d9",
        muted: "#8b949e",
        accent: "#58a6ff",
        success: "#3fb950",
        danger: "#f85149",
        warning: "#d29922",
      },
      boxShadow: {
        soft: "0 0 0 1px rgba(48, 54, 61, 0.6), 0 8px 24px rgba(1, 4, 9, 0.35)",
      },
      borderRadius: {
        xl2: "18px",
      },
    },
  },
  plugins: [],
}

