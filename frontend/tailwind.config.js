/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17211d",
        palm: "#126c55",
        lagoon: "#0f766e",
        coral: "#d75a3d",
        paper: "#fbfaf6"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(23, 33, 29, 0.09)"
      }
    }
  },
  plugins: []
};
