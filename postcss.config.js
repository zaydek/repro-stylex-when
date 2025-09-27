// https://github.com/facebook/stylex/discussions/825#discussioncomment-11720866

export default {
  plugins: {
    "@stylexjs/postcss-plugin": {
      include: ["src/**/*.{js,jsx,ts,tsx}"],
      useCSSLayers: true,
    },
    autoprefixer: {},
  },
};
