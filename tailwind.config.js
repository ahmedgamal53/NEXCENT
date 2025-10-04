/** @type {import('tailwindcss').Config} */
import flowbite from "flowbite/plugin";
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "node_modules/flowbite-react/**/*.{js,jsx,ts,tsx}", // 👈 مهم عشان الاقترحات تشتغل
  ],
  theme: {
    extend: {
      colors: {
        neutralsilver: "#F5F7FA",
        neutralDGrey: "#4D4D4D",
        brandprimary: "#4CAF4F",
        neutralGrey: "#717171",
        gray900: "#18191F",
      },
    },
  },
  plugins: [flowbite],
};
