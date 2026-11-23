/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paw: {
          pink: {
            50: '#FFF5F8',
            100: '#FFE8EF',
            200: '#FFD1DF',
            300: '#FFA4BD',
            400: '#FF759B',
            500: '#FB4F7D', // Main strawberry milk punch
            600: '#E62E61',
          },
          cream: {
            50: '#FFFDF9',
            100: '#FDFBF5',
            200: '#F7F2EA',
            300: '#EFE7DA',
          },
          matcha: {
            50: '#F0FDF4',
            100: '#DCFCE7',
            200: '#BBF7D0',
            500: '#22C55E',
            700: '#15803D',
          },
          butter: {
            50: '#FEFCE8',
            100: '#FEF9C3',
            200: '#FEF08A',
            400: '#FACC15',
            500: '#EAB308',
          },
          berry: {
            50: '#FAF5FF',
            100: '#F3E8FF',
            200: '#E9D5FF',
            500: '#A855F7',
          },
          ink: {
            900: '#1E1B22', // High contrast ink for text
            700: '#3D3846',
            500: '#6E6779',
            300: '#B0A8B9',
            100: '#E7E4EB',
          }
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'tactile': '3px 3px 0px 0px #1E1B22',
        'tactile-sm': '2px 2px 0px 0px #1E1B22',
        'tactile-lg': '5px 5px 0px 0px #1E1B22',
        'tactile-pink': '3px 3px 0px 0px #FB4F7D',
        'soft-pink': '0 12px 32px -8px rgba(251, 79, 125, 0.22)',
        'soft-glow': '0 0 25px rgba(255, 164, 189, 0.4)',
      },
      borderRadius: {
        'cute': '20px',
        'blob': '28px',
      }
    },
  },
  plugins: [],
}
