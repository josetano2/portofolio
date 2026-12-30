const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        page: token("page"),
        card: token("card"),
        raised: token("raised"),
        ink: token("ink"),
        soft: token("soft"),
        muted: token("muted"),
        accent: token("accent"),
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
