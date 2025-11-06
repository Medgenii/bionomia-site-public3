/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				lg: '1200px',
				xl: '1400px',
				'2xl': '1600px',
			},
		},
		extend: {
			colors: {
				primary: {
					50: '#F3EFFA',
					100: '#E5DDEF',
					500: '#6B46C1',
					600: '#5A3AA3',
					900: '#3D2870',
					DEFAULT: '#6B46C1',
				},
				secondary: {
					50: '#FDF8E8',
					500: '#D4AF37',
					600: '#B8941D',
					DEFAULT: '#D4AF37',
				},
				neutral: {
					50: '#FAFAF8',
					100: '#F5F4F0',
					200: '#E8E6E0',
					500: '#9B9A94',
					700: '#4A4A45',
					900: '#1C1C19',
				},
				success: '#10B981',
				warning: '#F59E0B',
				error: '#EF4444',
			},
			fontFamily: {
				heading: ['Playfair Display', 'Georgia', 'serif'],
				body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
			},
			fontSize: {
				// Responsive typography - mobile-first approach
				display: ['28px', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
				'h1': ['24px', { lineHeight: '1.2', letterSpacing: '-0.005em' }],
				'h2': ['20px', { lineHeight: '1.2' }],
				'h3': ['18px', { lineHeight: '1.3', letterSpacing: '0.01em' }],
				
				'display-sm': ['36px', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
				'h1-sm': ['32px', { lineHeight: '1.2', letterSpacing: '-0.005em' }],
				'h2-sm': ['28px', { lineHeight: '1.2' }],
				'h3-sm': ['24px', { lineHeight: '1.3', letterSpacing: '0.01em' }],
				
				'display-md': ['48px', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
				'h1-md': ['40px', { lineHeight: '1.2', letterSpacing: '-0.005em' }],
				'h2-md': ['36px', { lineHeight: '1.2' }],
				'h3-md': ['28px', { lineHeight: '1.3', letterSpacing: '0.01em' }],
				
				'display-lg': ['72px', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
				'h1-lg': ['56px', { lineHeight: '1.2', letterSpacing: '-0.005em' }],
				'h2-lg': ['48px', { lineHeight: '1.2' }],
				'h3-lg': ['32px', { lineHeight: '1.3', letterSpacing: '0.01em' }],
				
				'body-lg': ['18px', { lineHeight: '1.7' }],
				'body': ['16px', { lineHeight: '1.6', letterSpacing: '0.01em' }],
				'small': ['14px', { lineHeight: '1.5', letterSpacing: '0.02em' }],
				'caption': ['12px', { lineHeight: '1.4', letterSpacing: '0.05em' }],
			},
			spacing: {
				'xs': '8px',
				'sm': '16px',
				'md': '24px',
				'lg': '32px',
				'xl': '48px',
				'2xl': '64px',
				'3xl': '96px',
				'4xl': '128px',
				'5xl': '160px',
			},
			borderRadius: {
				'sm': '8px',
				'md': '12px',
				'lg': '16px',
				'xl': '24px',
				'full': '9999px',
			},
			boxShadow: {
				'sm': '0 2px 4px rgba(28, 28, 25, 0.04), 0 1px 2px rgba(28, 28, 25, 0.02)',
				'card': '0 4px 12px rgba(28, 28, 25, 0.08), 0 2px 4px rgba(28, 28, 25, 0.04)',
				'card-hover': '0 12px 24px rgba(28, 28, 25, 0.12), 0 6px 12px rgba(107, 70, 193, 0.06)',
				'modal': '0 24px 48px rgba(28, 28, 25, 0.15), 0 12px 24px rgba(28, 28, 25, 0.08)',
			},
			transitionDuration: {
				'fast': '300ms',
				'base': '400ms',
				'slow': '500ms',
				'luxury': '600ms',
			},
			transitionTimingFunction: {
				'elegant': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
			},
			backgroundImage: {
				'gradient-violet-gold': 'linear-gradient(135deg, #6B46C1 0%, #8B5FD9 50%, #D4AF37 100%)',
				'gradient-gold': 'linear-gradient(135deg, #D4AF37 0%, #F4E4B5 50%, #C9A961 100%)',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
}