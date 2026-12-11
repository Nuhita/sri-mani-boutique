/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Royal Blue, Crimson Red & Ice-White Editorial Palette
        haven: {
          dark: '#0D1B44',      // Deep royal navy
          espresso: '#172E6E',  // Primary royal blue
          cocoa: '#1D3A8A',     // Bright royal blue midtone
          amber: '#C82828',     // Signature crimson red accent
          sand: '#E8EEF9',      // Crisp ice-blue pill background
          sandHover: '#DCE6F7',
          cream: '#F3F6FC',     // Secondary editorial section bg
          ivory: '#FFFFFF',     // Pure crisp canvas
          border: '#DCE4F2',    // Cool hairline border
          ink: '#0F172A',       // Deep navy-slate headings
          muted: '#475569'      // Clean slate body copy
        },
        // Mapped semantic aliases
        vic: {
          purple: '#1D3A8A',    // Royal blue primary
          hover: '#12255E',     // Deeper blue hover
          deep: '#0D1B44',      // Dark navy surfaces
          darker: '#091230',    // Deepest footer navy
          red: '#C82828',       // Signature crimson red
          redHover: '#A51D1D',  // Darker crimson hover
          coral: '#FCA5A5',     // High-contrast light red on dark blue
          lilac: '#F0F4FC',     // Soft ice-blue tint
          surface: '#F3F6FC',   // Ice-blue section bg
          surfaceAlt: '#EBF0FA',
          border: '#DCE4F2',    // Cool hairline border
          ink: '#0F172A',       // Deep navy ink
          muted: '#475569'      // Slate muted copy
        }
      },
      boxShadow: {
        soft: '0 18px 50px rgba(13, 27, 68, .08)',
        card: '0 14px 40px rgba(13, 27, 68, .06)',
        glass: '0 10px 32px rgba(9, 18, 48, .28)'
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
}
