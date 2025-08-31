/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(220, 100%, 50%)",
        accent: "hsl(180, 80%, 45%)",
        bg: "hsl(215, 20%, 95%)",
        surface: "hsl(0, 0%, 100%)",
        textPrimary: "hsl(220, 40%, 15%)",
        textSecondary: "hsl(220, 20%, 40%)",
        dark: {
          bg: "hsl(220, 20%, 8%)",
          surface: "hsl(220, 15%, 12%)",
          border: "hsl(220, 15%, 20%)",
        }
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
      },
      spacing: {
        sm: "8px",
        md: "12px",
        lg: "20px",
      },
      boxShadow: {
        card: "0 4px 12px hsla(220, 20%, 30%, 0.1)",
        modal: "0 12px 32px hsla(220, 20%, 30%, 0.15)",
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}