// babel.config.js
module.exports = {
  presets: ['@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@design-system': './src/design-system',
          '@config': './src/config',
          '@assets': './src/assets',
          '@components': './src/components',
          '@screens': './src/screens',
          '@utils': './src/utils',
          '@services': './src/services',
          '@hooks': './src/hooks',
          '@navigator': './src/navigator',
          '@navigation': './src/navigation',
          '@common': './src/common',
        },
      },
    ],
    // IMPORTANT: must be last
    'react-native-reanimated/plugin',
  ],
};
