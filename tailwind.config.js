/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Dark theme colors
        background: {
          DEFAULT: '#212121',
          secondary: '#1a1a1a',
          card: '#2a2a2a',
          elevated: '#303030'
        },
        primary: {
          DEFAULT: '#ef9248',
          dark: '#e67e22',
          light: '#f39c5a'
        },
        text: {
          DEFAULT: '#ffffff',
          secondary: '#9ca3af',
          muted: '#6b7280',
          light: '#d1d5db'
        },
        border: {
          DEFAULT: '#374151',
          light: '#4b5563',
          dark: '#1f2937'
        },
        status: {
          success: '#22c55e',
          warning: '#fbbf24',
          error: '#ef4444',
          info: '#3b82f6'
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        'sm': '6px',
        'DEFAULT': '8px',
        'md': '10px',
        'lg': '12px',
        'xl': '16px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
    },
  },
  plugins: [],
}