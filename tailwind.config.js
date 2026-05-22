/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'primary':                  '#984800',
        'primary-container':        '#f47d1f',
        'primary-fixed':            '#ffdbc8',
        'primary-fixed-dim':        '#ffb68a',
        'on-primary':               '#ffffff',
        'on-primary-container':     '#592700',

        'secondary':                '#555f71',
        'secondary-container':      '#d6e0f6',
        'secondary-fixed':          '#d9e3f9',
        'on-secondary':             '#ffffff',
        'on-secondary-container':   '#596376',

        'tertiary':                 '#645d56',
        'tertiary-fixed':           '#ebe1d8',
        'on-tertiary':              '#ffffff',
        'on-tertiary-container':    '#3a342e',

        'background':               '#f8f9ff',
        'surface':                  '#f8f9ff',
        'surface-container':        '#e5eeff',
        'surface-container-low':    '#eff4ff',
        'surface-container-high':   '#dce9ff',
        'surface-container-lowest': '#ffffff',
        'surface-variant':          '#d4e4fc',
        'surface-dim':              '#ccdbf4',

        'on-surface':               '#0d1c2e',
        'on-surface-variant':       '#574236',
        'outline':                  '#8a7264',
        'outline-variant':          '#dec1b1',

        'error':                    '#ba1a1a',
        'error-container':          '#ffdad6',
        'on-error':                 '#ffffff',

        'inverse-surface':          '#223144',
        'inverse-on-surface':       '#eaf1ff',
        'inverse-primary':          '#ffb68a',
      },
      fontFamily: {
        'display': ['"Plus Jakarta Sans"', 'sans-serif'],
        'body':    ['"Work Sans"', 'sans-serif'],
        'label':   ['"Hanken Grotesk"', 'sans-serif'],
      },
      fontSize: {
        'display-lg':        ['56px', { lineHeight: '64px',  letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-lg-mobile': ['36px', { lineHeight: '44px',  letterSpacing: '-0.01em', fontWeight: '700' }],
        'headline-md':       ['32px', { lineHeight: '40px',  fontWeight: '600' }],
        'headline-sm':       ['24px', { lineHeight: '32px',  fontWeight: '600' }],
        'body-lg':           ['18px', { lineHeight: '28px',  fontWeight: '400' }],
        'body-md':           ['16px', { lineHeight: '24px',  fontWeight: '400' }],
        'label-md':          ['14px', { lineHeight: '20px',  letterSpacing: '0.05em', fontWeight: '600' }],
      },
      borderRadius: {
        DEFAULT: '4px',
        'lg':    '8px',
        'xl':    '12px',
        '2xl':   '16px',
        '3xl':   '24px',
        '4xl':   '32px',
        '5xl':   '40px',
        'full':  '9999px',
      },
      maxWidth: {
        'container': '1280px',
      },
      boxShadow: {
        'card':  '0 4px 20px rgba(45,55,72,0.05)',
        'modal': '0 12px 32px rgba(45,55,72,0.12)',
        'hero':  '0 20px 60px rgba(45,55,72,0.15)',
        'cta':   '0 4px 20px rgba(244,125,31,0.30)',
      },
    },
  },
  plugins: [],
}
