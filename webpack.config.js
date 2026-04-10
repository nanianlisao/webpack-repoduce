const HtmlWebpackPlugin = require("html-webpack-plugin");
const { library } = require("webpack");

module.exports = {
  entry: "./src/index.js",
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: ["babel-loader"],
      },
    ],
  },
  devServer: {
    client: {
      overlay: false,
    },
  },
  // FIX: Disable lazyCompilation for UMD builds to prevent race condition
  // When lazyCompilation is true + output.library.type is 'umd',
  // webpack tries to create the UMD wrapper before external dependencies
  // (React, antd) are lazily-compiled and ready, causing first-load errors.
  experiments: {
    lazyCompilation: process.env.MODE !== 'umd' ? true : false,
  },
  output: {
    library: {
      name: "demo",
      type: "umd",
    },
  },
  externals: {
    react: "React",
    "react-dom": "ReactDOM",
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./document.html",
    }),
  ],
};
