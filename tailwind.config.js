/** @type {import('tailwindcss').Config} */
module.exports = {
  // Khai báo đường dẫn tới tất cả các tệp chứa class Tailwind của bạn
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}", "./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}
