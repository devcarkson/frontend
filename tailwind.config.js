/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        carkson: {
          orange: '#ED9B40',
          'orange-hover': '#E08A30',
          mint: '#61C9A8',
          'mint-hover': '#4DB897',
          navy: '#101827',
          'navy-light': '#1A2436',
          'soft-gray': '#F8FAFC',
          'body-text': '#334155',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1.5rem',
          sm: '2rem',
          lg: '3rem',
          xl: '4rem',
          '2xl': '5rem',
        },
      },
      borderRadius: {
        'card': '0.75rem',
        'card-lg': '1rem',
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'card-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
      transitionDuration: {
        'card': '300ms',
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: 'inherit',
            p: { margin: '0.5em 0' },
            strong: { fontWeight: '600', color: 'inherit' },
            em: { fontStyle: 'italic', color: 'inherit' },
            code: { 
              backgroundColor: 'rgb(241 245 249)', 
              padding: '0.2em 0.4em', 
              borderRadius: '0.25rem',
              fontWeight: '500',
              fontSize: '0.875em',
            },
            'code::before': { content: '""' },
            'code::after': { content: '""' },
            ul: { listStyleType: 'disc', paddingLeft: '1.25em' },
            ol: { listStyleType: 'decimal', paddingLeft: '1.25em' },
            li: { margin: '0.25em 0' },
            h3: { fontSize: '1em', fontWeight: '600', marginTop: '1em', marginBottom: '0.5em' },
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}