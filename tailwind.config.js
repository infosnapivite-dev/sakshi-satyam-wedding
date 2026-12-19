/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'mockup': '768px',
      },
      width: {
        'iphone': '393px',
      },
      height: {
        'iphone': '852px',
      },
      borderRadius: {
        'iphone': '54px',
        'screen': '46px',
      },
      fontFamily: {
        serif: ['"Lora"', '"Cormorant Garamond"', '"Playfair Display"', 'serif'],
        cormorant: ['"Lora"', '"Cormorant Garamond"', 'serif'],
        lora: ['"Lora"', '"Cormorant Garamond"', 'serif'],
        playfair: ['"Playfair Display"', 'serif'],
        script: ['"Alex Brush"', '"Great Vibes"', '"Cormorant Garamond"', 'cursive', 'serif'],
        wolmer: ['"Wolmer"', '"Cormorant Garamond"', 'serif'],
        donatora: ['"Donatora"', '"Cormorant Garamond"', '"Playfair Display"', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        hindi: ['"Rozha One"', '"Nirmala UI"', '"Mangal"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

