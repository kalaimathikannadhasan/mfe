// const HtmlWebpackPlugin = require("html-webpack-plugin");
// const { ModuleFederationPlugin } = require("webpack").container;

// module.exports = {
//   entry: "./src/index.js",
//   mode: "development",
//   devServer: {
//     port: 3002,
//     historyApiFallback: true,
//     headers: {
//       "Access-Control-Allow-Origin": "*"
//     }
//   },
//   output: {
//     publicPath: "auto"
//   },
//   module: {
//     rules: [
//       {
//         test: /\\.jsx?$/,
//         exclude: /node_modules/,
//         use: {
//           loader: "babel-loader",
//           options: {
//             presets: ["@babel/preset-env", "@babel/preset-react"]
//           }
//         }
//       }
//     ]
//   },
//   resolve: {
//     extensions: [".js", ".jsx"]
//   },
//   plugins: [
//     new ModuleFederationPlugin({
//       name: "app2",
//       filename: "remoteEntry.js",
//       exposes: {
//         "./RemoteApp": "./src/RemoteApp.jsx"
//       },
//       shared: {
//         react: { singleton: true, requiredVersion: "18.3.1" },
//         "react-dom": { singleton: true, requiredVersion: "18.3.1" }
//       }
//     }),
//     new HtmlWebpackPlugin({
//       template: "./public/index.html"
//     })
//   ]
// };


const HtmlWebpackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin =
  require("webpack/lib/container/ModuleFederationPlugin");

module.exports = {
  entry: "./src/index.js",

  mode: "development",

  devServer: {
    port: 3002,
    historyApiFallback: true
  },

  output: {
    publicPath: "auto"
  },
module: {
  rules: [
    {
      test: /\.(js|jsx)$/,
      exclude: /node_modules/,
      use: {
        loader: "babel-loader"
      }
    },
    {
      test: /\.css$/,
      use: ["style-loader", "css-loader"]
    }
  ]
},
  resolve: {
    extensions: [".js", ".jsx"]
  },

  plugins: [
    new ModuleFederationPlugin({
      name: "app2",
      filename: "remoteEntry.js",

      exposes: {
        "./RemoteApp": "./src/RemoteApp.jsx"
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: false
        },
        "react-dom": {
          singleton: true,
          requiredVersion: false
        }
      }
    }),

    new HtmlWebpackPlugin({
      template: "./public/index.html"
    })
  ]
};
