/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",],
  theme: {
    extend: {colors:{green_grass : '#264750',},},
  },
  plugins: [],
}

/*
green_grass: '#0D3A23',
This color is used for various elements in the chat application, such as borders, backgrounds 
*/