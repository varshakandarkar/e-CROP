
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        customHover: '#fdfbef',
        coffee: '#472b03ff', 
      },
      keyframes: {
        squareSshapeGreen: {
          "0%": { transform: "scale(0)" },
          "100%": { transform: "scale(1)" }
        },
        squareSshapeYellow: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(0)" }
        },
        zumpX: {
          "0%": { left: "0%" },
          "100%": { left: "100%" },
        },
        treeMove2: {
          "0%, 100%": { transform: "translateY(-50%) rotate(0deg)" },
          "25%, 75%": { transform: "translateY(-50%) rotate(-10deg)" },
          "50%": { transform: "translateY(-50%) rotate(10deg)" },
        },
      },
      animation: {
        squareSshapeGreen: "squareSshapeGreen 1.5s infinite alternate",
        squareSshapeYellow: "squareSshapeYellow 1.5s infinite alternate",
        zumpX: "zumpX 15s linear infinite",
        treeMove2: "treeMove2 4s linear infinite",
      },
    }
  },
  plugins: [],
}
