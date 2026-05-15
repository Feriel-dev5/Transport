const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Remplacer react-native-maps par un mock sur web
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (
    platform === 'web' &&
    (moduleName === 'react-native-maps' ||
     moduleName.includes('react-native-maps'))
  ) {
    return {
      filePath: path.resolve(__dirname, 'src/mocks/react-native-maps.js'),
      type: 'sourceFile',
    };
  }
  // Résolution par défaut
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;