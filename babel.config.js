module.exports = {
  presets: ['@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          '@assets': './src/assets',
          '@api': './src/api',
          '@screens': './src/screens',
          '@services': './src/services',
          '@navigation': './src/navigation',
          '@stores': './src/stores',
          '@utils': './src/utils',
          '@components': './src/components',
          '@lib': './src/lib',
        },
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
      },
    ],
  ],
};

