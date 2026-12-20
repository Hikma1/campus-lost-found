/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // ── Brand palette ──────────────────────────────
        navy: {
          DEFAULT: '#202C48',
          50:  '#ECEEF4',
          100: '#D4D9E8',
          200: '#AAB3D1',
          300: '#7F8EBA',
          400: '#5569A3',
          500: '#3B4F8C',
          600: '#2E3D72',
          700: '#202C48', // DEFAULT
          800: '#141C30',
          900: '#080C18',
        },
        // Muted blue — secondary accent
        'muted-blue': {
          DEFAULT: '#8298C7',
          50:  '#F0F3FA',
          100: '#DAE2F3',
          200: '#B6C5E6',
          300: '#8298C7', // DEFAULT
          400: '#6680B8',
          500: '#4D68A9',
        },
        // Soft lavender — tertiary accent
        lavender: {
          DEFAULT: '#C5B8E2',
          50:  '#F5F3FB',
          100: '#EAE6F6',
          200: '#D5CEED',
          300: '#C5B8E2', // DEFAULT
          400: '#AFA0D7',
          500: '#9A88CC',
        },
        // Warm gold — highlight accent
        gold: {
          DEFAULT: '#D6A76C',
          50:  '#FDF6ED',
          100: '#F9EDD9',
          200: '#F2D9B1',
          300: '#E9C389',
          400: '#D6A76C', // DEFAULT
          500: '#C08D4F',
        },

        // ── Semantic tokens ────────────────────────────
        success:  '#16865A',
        warning:  '#D99124',
        error:    '#C94040',
        border:   '#E2E0D8',          // warm-tinted border

        'text-primary':   '#1A1E2C',  // near-black, warm
        'text-secondary': '#6B6E80',  // muted mid-tone

        surface:    '#FFFFFF',
        background: '#F6F5F0',        // warm off-white
      },

      fontFamily: {
        // Headings — editorial serif
        serif: ['Lora', 'Georgia', 'serif'],
        // Body, UI, buttons — geometric sans
        sans:  ['Manrope', 'system-ui', 'sans-serif'],
      },

      boxShadow: {
        // Intentional, restrained shadows
        card:       '0 1px 2px 0 rgba(32,44,72,0.05)',
        'card-hover':'0 4px 20px 0 rgba(32,44,72,0.09)',
        modal:      '0 16px 48px 0 rgba(32,44,72,0.14)',
        input:      '0 0 0 3px rgba(130,152,199,0.18)',
      },

      borderRadius: {
        DEFAULT: '6px',
        sm:  '4px',
        md:  '6px',
        lg:  '8px',
        xl:  '10px',
        '2xl': '14px',
        '3xl': '20px',
        full: '9999px',
      },

      letterSpacing: {
        tighter: '-0.03em',
        tight:   '-0.02em',
        snug:    '-0.01em',
        normal:   '0',
        wide:    '0.02em',
        wider:   '0.06em',
        widest:  '0.12em',
      },

      lineHeight: {
        editorial: '1.15',
        heading:   '1.2',
        snug:      '1.35',
        normal:    '1.5',
        relaxed:   '1.65',
        loose:     '1.8',
      },

      animation: {
        'fade-in':    'fadeIn 0.3s ease-out',
        'slide-up':   'slideUp 0.4s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:    { '0%': { opacity: '0' },                                       '100%': { opacity: '1' } },
        slideUp:   { '0%': { opacity: '0', transform: 'translateY(14px)' },         '100%': { opacity: '1', transform: 'translateY(0)' } },
        pulseSoft: { '0%, 100%': { opacity: '1' },                                  '50%':  { opacity: '0.6' } },
      },
    },
  },
  plugins: [],
};
