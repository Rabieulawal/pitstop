const path = require('path')
const withMDX = require('@next/mdx')({ extension: /\.mdx?$/ })
const monorepoRoot = path.resolve(__dirname, '..')
module.exports = withMDX({
  pageExtensions: ['js', 'jsx', 'mdx'],
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/Pitstop-Temporary-Draft',
  assetPrefix: '/Pitstop-Temporary-Draft/',
  outputFileTracingRoot: monorepoRoot,
  turbopack: {
    root: monorepoRoot
  },
  transpilePackages: ['@hackclub/theme', '@hackclub/meta']
})
