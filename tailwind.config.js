/** @type {import('tailwindcss').Config} */
/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
  			'inter-tight': [
  				'Inter Tight',
  				'sans-serif'
  			],
  			'erode': [
  				'Erode',
  				'sans-serif'
  			],
  			'roboto': [
  				'Roboto',
  				'sans-serif'
  			]
  		},
    },
  },
  plugins: ['tailwind-scrollbar'],
}

