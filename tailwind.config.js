/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Explicitly use class-based dark mode (disabled by default)
  theme: {
    extend: {
      colors: {
        // Primary brand colors
        primary: {
          DEFAULT: '#224292',
          dark: '#1a3470',
          light: '#2e57b8'
        },
        // Accent colors
        accent: {
          DEFAULT: '#42928b',
          dark: '#357a74',
          light: '#5aa49e'
        },
        // Background colors
        background: {
          DEFAULT: '#F0F3FA',
          light: '#FFFFFF',
          card: '#FFFFFF',
          hover: '#F8F9FC'
        },
        // Text colors
        text: {
          DEFAULT: '#1f1f1f',
          secondary: '#4a5568',
          light: '#718096'
        },
        // Border colors
        border: {
          DEFAULT: '#e2e8f0',
          light: '#f0f4f8',
          dark: '#cbd5e0'
        },
        // Status colors
        status: {
          success: '#48bb78',
          warning: '#ed8936',
          error: '#f56565',
          info: '#4299e1'
        },
        // Priority colors
        priority: {
          low: '#d4edda',
          'medium-low': '#fff3cd',
          'medium-high': '#fed8b1',
          high: '#f8d7da',
          critical: '#e7d5f3'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        inter: ['Inter', 'system-ui', 'sans-serif']
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideIn: {
          '0%': { 
            opacity: '0',
            transform: 'translateX(-10px)'
          },
          '100%': { 
            opacity: '1',
            transform: 'translateX(0)'
          }
        },
        slideUp: {
          '0%': { 
            opacity: '0',
            transform: 'translateY(10px)'
          },
          '100%': { 
            opacity: '1',
            transform: 'translateY(0)'
          }
        },
        scaleIn: {
          '0%': { 
            opacity: '0',
            transform: 'scale(0.95)'
          },
          '100%': { 
            opacity: '1',
            transform: 'scale(1)'
          }
        }
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'DEFAULT': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'card': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'button': '0 2px 4px rgba(34, 66, 146, 0.15)'
      },
      borderRadius: {
        'sm': '0.25rem',
        'DEFAULT': '0.5rem',
        'md': '0.5rem',
        'lg': '0.75rem',
        'xl': '1rem',
        'card': '0.75rem'
      }
    },
  },
  plugins: [],
}