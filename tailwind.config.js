module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        obsidian: "#000000",
        surface: "#2a272a",
        muted: "#4b4a54",
        slate: "#677381",
        steel: "#82a0aa",
        ice: "#a3cfcd",
      },
    },
  },
  plugins: [],
};