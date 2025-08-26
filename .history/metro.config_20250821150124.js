const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require("path");
/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const defaultConfig = getDefaultConfig(__dirname);
const config = {
  resolver: {
    ...defaultConfig.resolver,
    assetExts: [
      ...defaultConfig.resolver.assetExts,
      "png",
      "jpg",
      "jpeg",
      "gif",
      "webp",
    ],
  },
  watchFolders: [
    path.resolve(__dirname, "frontend/app/assets/images"), // 👈 makes Metro watch your app/assets
  ],
};
module.exports = mergeConfig(getDefaultConfig(__dirname), config);
