/**
 * gmx-ds · Preset para Tailwind CSS
 *
 * Uso:
 *   // tailwind.config.js
 *   const gmxPreset = require('gmx-ds/tokens/tailwind.preset');
 *
 *   module.exports = {
 *     presets: [gmxPreset],
 *     content: ['./src/**\/*.{html,js,jsx,ts,tsx,vue}'],
 *   };
 *
 * Luego úsalo en tus clases:
 *   <h1 class="text-gmx-guinda font-display">Título</h1>
 *   <div class="bg-gmx-guinda-oscuro text-white">...</div>
 */

module.exports = {
  theme: {
    extend: {
      colors: {
        gmx: {
          guinda: '#9b2247',
          'guinda-oscuro': '#611232',
          verde: '#1e5b4f',
          'verde-oscuro': '#002f2a',
          oro: '#a57f2c',
          arena: '#e6d194',
          negro: '#161a1d',
          gris: '#98989a',
          'gris-70': '#4d4d4d',
          'gris-50': '#808080',
          'gris-20': '#cccccc',
        },
      },
      fontFamily: {
        display: ['Patria', 'Fraunces', 'Georgia', 'serif'],
        body: ['Noto Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'SF Mono', 'monospace'],
      },
      fontSize: {
        'gmx-xs':   ['11px', { lineHeight: '1.55' }],
        'gmx-sm':   ['13px', { lineHeight: '1.55' }],
        'gmx-base': ['15px', { lineHeight: '1.55' }],
        'gmx-md':   ['18px', { lineHeight: '1.55' }],
        'gmx-lg':   ['22px', { lineHeight: '1.4' }],
        'gmx-xl':   ['28px', { lineHeight: '1.25' }],
        'gmx-2xl':  ['36px', { lineHeight: '1.15' }],
        'gmx-3xl':  ['48px', { lineHeight: '1.05' }],
        'gmx-4xl':  ['64px', { lineHeight: '1.05' }],
        'gmx-5xl':  ['88px', { lineHeight: '0.95' }],
      },
      letterSpacing: {
        'gmx-tight': '-0.02em',
        'gmx-caps':  '0.15em',
      },
      borderColor: {
        'gmx-oro': '#a57f2c',
      },
    },
  },
};
