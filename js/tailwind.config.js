tailwind.config = {
  theme: {
    extend: {
      colors: { sap: '#0A6ED1', navy: '#0B192C' },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace']
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)'
      },
      keyframes: {
        pulseDot: { '0%, 100%': { opacity: '1', transform: 'scale(1)' }, '50%': { opacity: '.45', transform: 'scale(1.25)' } },
        floatOrb: { '0%, 100%': { transform: 'translate3d(0,0,0)' }, '50%': { transform: 'translate3d(0,-18px,0)' } },
        fadeUp: { from: { opacity: '0', transform: 'translate3d(0,10px,0)' }, to: { opacity: '1', transform: 'translate3d(0,0,0)' } },
        squash: {
          '0%': { transform: 'scale(1)' },
          '35%': { transform: 'scaleX(1.06) scaleY(0.92)' },
          '68%': { transform: 'scaleX(0.97) scaleY(1.04)' },
          '100%': { transform: 'scale(1)' }
        },
        squashX: {
          '0%': { transform: 'scaleX(1) scaleY(1)' },
          '40%': { transform: 'scaleX(0.92) scaleY(1.05)' },
          '70%': { transform: 'scaleX(1.04) scaleY(0.98)' },
          '100%': { transform: 'scaleX(1) scaleY(1)' }
        },
        pop: {
          '0%': { opacity: '0', transform: 'scale(0.86)' },
          '65%': { opacity: '1', transform: 'scale(1.06)' },
          '100%': { opacity: '1', transform: 'scale(1)' }
        },
        slideInRight: { from: { opacity: '0', transform: 'translate3d(14px,0,0)' }, to: { opacity: '1', transform: 'translate3d(0,0,0)' } },
        slideInLeft: { from: { opacity: '0', transform: 'translate3d(-14px,0,0)' }, to: { opacity: '1', transform: 'translate3d(0,0,0)' } },
        ripple: { from: { opacity: '.45', transform: 'scale(0)' }, to: { opacity: '0', transform: 'scale(2.6)' } }
      },
      animation: {
        'pulse-dot': 'pulseDot 2.2s ease-in-out infinite',
        'float-orb': 'floatOrb 9s ease-in-out infinite',
        'fade-up': 'fadeUp 0.32s cubic-bezier(0.22, 1, 0.36, 1) both',
        squash: 'squash 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'squash-x': 'squashX 0.26s cubic-bezier(0.34, 1.56, 0.64, 1)',
        pop: 'pop 0.28s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        'slide-in-right': 'slideInRight 0.28s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slide-in-left': 'slideInLeft 0.28s cubic-bezier(0.22, 1, 0.36, 1) both',
        ripple: 'ripple 0.5s ease-out forwards'
      }
    }
  }
};
