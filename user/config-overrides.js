const { override, addWebpackPlugin, addBabelPlugin } = require('customize-cra');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const CompressionPlugin = require('compression-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');

module.exports = override(
  // Add bundle analyzer (optional - for development)
  process.env.ANALYZE && addWebpackPlugin(new BundleAnalyzerPlugin()),
  
  // Add compression plugin for gzip
  addWebpackPlugin(
    new CompressionPlugin({
      filename: '[path][base].gz',
      algorithm: 'gzip',
      test: /\.(js|css|html|svg)$/,
      threshold: 10240,
      minRatio: 0.8,
    })
  ),
  
  // Optimize bundle splitting
  (config) => {
    // Optimize chunk splitting
    config.optimization.splitChunks = {
      chunks: 'all',
      cacheGroups: {
        vendor: {
          test: /[\\/]node_modules[\\/]/,
          name: 'vendors',
          chunks: 'all',
          priority: 10,
        },
        common: {
          name: 'common',
          minChunks: 2,
          chunks: 'all',
          priority: 5,
        },
        // Separate heavy libraries
        three: {
          test: /[\\/]node_modules[\\/](three|@react-three)[\\/]/,
          name: 'three',
          chunks: 'all',
          priority: 20,
        },
        mui: {
          test: /[\\/]node_modules[\\/](@mui|@emotion)[\\/]/,
          name: 'mui',
          chunks: 'all',
          priority: 15,
        },
        carousel: {
          test: /[\\/]node_modules[\\/](swiper|react-slick|slick-carousel)[\\/]/,
          name: 'carousel',
          chunks: 'all',
          priority: 15,
        },
      },
    };

    // Optimize Terser for better minification
    config.optimization.minimizer = [
      new TerserPlugin({
        terserOptions: {
          compress: {
            drop_console: process.env.NODE_ENV === 'production',
            drop_debugger: process.env.NODE_ENV === 'production',
          },
        },
      }),
    ];

    return config;
  }
); 