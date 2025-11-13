/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}", // Scans all your source files for Tailwind classes
    ],
    theme: {
        extend: {
            colors: {
                primary: '#0A84FF',
                dark: '#0D1117',
                light: '#F5F5F5'
            },
            fontFamily: {
                sans: ["Inter", "system-ui", "sans-serif"],
            },
        },
    },
    plugins: [],
}
