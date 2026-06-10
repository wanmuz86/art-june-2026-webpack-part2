const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');


module.exports = {
 mode: 'development',

 // entry: Specifies multiple entry points (main and another).
 entry: {
    // Multiple entry point
    // -> main.  , eg public entry point
    // -> another  , eg : admin entry point 
   main: './src/index.tsx',
   another: './src/anotherEntry.tsx'
 },
 output: {
    // [name] <- the value of name
    // main.bundle.js and another.bundle.js
   filename: '[name].bundle.js',
   path: path.resolve(__dirname, 'dist'),
   publicPath: '/'
 },
 resolve: {
   extensions: ['.ts', '.tsx', '.js', '.jsx']
 },
 module: {
   rules: [
     {
       test: /\.tsx?$/,
       use: 'ts-loader',
       exclude: /node_modules/
     },
     {
       test: /\.css$/,
       use: ['style-loader', 'css-loader']
     }
   ]
 },
 devServer: {
   static: {
       directory: path.join(__dirname, 'dist'),
     },
     compress: true, // Enables gzip compression for everything served
     port: 3000, // Port to access your dev server
     historyApiFallback: true, // Enables HTML5 mode
     hot: true, // Hot Module Replacement (HMR) feature
     open: true, // Opens the browser after the server starts
 },
 plugins: [
   // is used to generate multiple HTML files, each including its respective entry point's bundle.
   new HtmlWebpackPlugin({

    // html based on the entry point
    // 'main' entry point will load index.html
     template: './public/index.html',
     chunks: ['main'] // Default entry point
   }),

     // 'another' entry point will load another.html
   new HtmlWebpackPlugin({
     template: './public/another.html',
     filename: 'another.html',
     chunks: ['another'] // Additional entry point
   })
 ],
 optimization: {
   splitChunks: {
     chunks: 'all',
     name: 'vendors', //Configures code splitting to handle vendor chunks/ library optimiization.
   }
 }
};
