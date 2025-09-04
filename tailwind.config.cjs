/** @type {import('tailwindcss').Config} */
module.exports = {
content: [
'./index.html',
'./src/**/*.{js,jsx,ts,tsx}',
],
theme: {
extend: {
colors: {
bg: '#0b0e13',
panel: '#0f141c',
border: '#1f2833',
accent: '#60a5fa',
},
boxShadow: {
soft: '0 10px 30px rgba(0,0,0,0.25)'
},
borderRadius: {
'2xl': '1rem'
}
},
},
plugins: [],
}