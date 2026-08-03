// metro.config.js
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");
const path = require("path");

const config = getDefaultConfig(__dirname);

config.transformer.babelTransformerPath = require.resolve("react-native-svg-transformer");
config.resolver.assetExts = config.resolver.assetExts.filter((ext) => ext !== "svg");
config.resolver.sourceExts.push("svg");

const projectRoot = __dirname;
config.watchFolders = [projectRoot];

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName.startsWith("@components")) {
    return context.resolveRequest(context, moduleName.replace("@components", path.resolve(projectRoot, "src/components")), platform);
  }
  if (moduleName.startsWith("@assets")) {
    return context.resolveRequest(context, moduleName.replace("@assets", path.resolve(projectRoot, "src/assets")), platform);
  }
  if (moduleName.startsWith("@src")) {
    return context.resolveRequest(context, moduleName.replace("@src", path.resolve(projectRoot, "src")), platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = withNativeWind(config, { input: "./global.css" });