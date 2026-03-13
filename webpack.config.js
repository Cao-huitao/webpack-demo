const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
module.exports = {
    mode: 'development', // 开发模式
    entry: './src/index.js', // 入口文件路径
    output: {
        filename: 'bundle.js', // 打包后输出的文件名
        path: path.resolve(__dirname, 'dist') // 输出目录（自动生成）
    },
    plugins: [
        new HtmlWebpackPlugin({
            title: 'Webpack 自动生成 HTML'
        })
    ]
};