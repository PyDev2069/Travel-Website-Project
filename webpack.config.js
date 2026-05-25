const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  mode: "development",

  entry: "./src/main.jsx",

  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
    clean: true,
    // ✅ Required for React Router — ensures assets are always found from root
    publicPath: "/",
  },

  resolve: {
    extensions: [".js", ".jsx", ".mjs"],
  },

  module: {
    rules: [
      // Fix for roughjs/excalidraw ESM fully-specified errors
      {
        test: /\.m?js$/,
        include: /node_modules/,
        resolve: {
          fullySpecified: false,
        },
      },

      // App source files
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: [
              ["@babel/preset-env", { modules: "auto" }],
              ["@babel/preset-react", { runtime: "automatic" }],
            ],
          },
        },
      },

      {
        test: /\.scss$/,
        use: ["style-loader", "css-loader", "sass-loader"],
      },

      // Required for excalidraw's own CSS
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
  ],

  devServer: {
    static: "./dist",
    hot: true,
    port: 3000,
    open: true,
    // ✅ THIS is the key addition — without it, refreshing any page
    // other than "/" gives a 404 because the dev server looks for
    // an actual file at that path instead of letting React Router handle it
    historyApiFallback: true,
  },
};
