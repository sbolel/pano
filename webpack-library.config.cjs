const createConfig = require('./bin/create-webpack-config.cjs')

module.exports = [
  createConfig({ library: 'module' }),
  createConfig({ library: 'commonjs2' })
]
