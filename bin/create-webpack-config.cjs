const path = require('node:path')
const { readFileSync } = require('node:fs')
const webpack = require('webpack')
const TerserPlugin = require('terser-webpack-plugin')
const { version } = require('../package.json')

const root = path.resolve(__dirname, '..')
const panolensLicense = readFileSync(require.resolve('panolens/LICENSE'), 'utf8').trim()
const tweenEntry = require.resolve('@tweenjs/tween.js', { paths: [path.dirname(require.resolve('panolens'))] })
const tweenLicense = readFileSync(path.resolve(tweenEntry, '../../LICENSE'), 'utf8').trim()
const threeLicense = readFileSync(path.resolve(require.resolve('three'), '../../LICENSE'), 'utf8').trim()

module.exports = ({ dev = false, library } = {}) => {
  const esm = library === 'module'
  const extension = dev ? '.js' : '.min.js'
  return {
    entry: path.join(root, 'src/index.js'),
    mode: dev ? 'development' : 'production',
    devtool: 'source-map',
    module: {
      rules: [{ test: /\.js$/, include: path.join(root, 'src'), use: 'babel-loader' }]
    },
    output: {
      path: path.join(root, library ? 'lib' : 'dist'),
      filename: library ? (esm ? 'index.js' : 'pano.cjs') : 'pano' + extension,
      chunkFilename: '[name]' + extension,
      globalObject: 'globalThis',
      library: library ? { type: library } : { name: 'Pano', type: 'umd' }
    },
    ...(library && {
      externalsType: esm ? 'module' : 'commonjs',
      externals: { three: 'three' }
    }),
    ...(esm && { experiments: { outputModule: true } }),
    plugins: [
      new webpack.BannerPlugin({
        banner: [
          `pano.js v${version} | (c) Sinan Bolel & Prescott Prue`,
          'Panolens.js\n' + panolensLicense,
          ...(!library ? ['Tween.js\n' + tweenLicense, 'Three.js\n' + threeLicense] : [])
        ].join('\n\n')
      })
    ],
    optimization: {
      minimize: !library && !dev,
      minimizer: [new TerserPlugin({
        extractComments: false,
        terserOptions: { format: { comments: /^!|@license/ } }
      })],
      splitChunks: library
        ? false
        : {
            cacheGroups: {
              default: false,
              defaultVendors: {
                name: 'pano-vendor',
                filename: 'pano-vendor' + extension,
                test: /[\\/]node_modules[\\/]/,
                chunks: 'all',
                enforce: true
              }
            }
          }
    }
  }
}
