/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        sand: "#F4EDE7",
        linen: "#FBF7F4",
        pearl: "#FFFFFF",
        cocoa: "#220707",
        taupe: "#7B6A63",
        rose: "#E6CFC4",
        champagne: "#E3C6AD",
        gold: "#C9A24D",
        goldDark: "#B0893F",
        borderSoft: "#EADFD8",
      },
      boxShadow: {
        soft: "0 6px 18px rgba(62,43,36,0.08)",
        card: "0 10px 30px rgba(62,43,36,0.12)",
        float: "0 16px 40px rgba(0,0,0,0.15)",
      },
      borderRadius: {
        xl: "20px",
        "2xl": "28px",
      },
      zIndex: {
        header: "1000",
        dropdown: "999",
        modal: "1050",
      },
    },
  },
  plugins: [],
};