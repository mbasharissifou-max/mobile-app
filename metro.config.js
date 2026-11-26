// metro.config.js
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");
const path = require("path");

const projectRoot = __dirname;
const config = getDefaultConfig(projectRoot);

// SVG support (Expo-specific transformer entry)
config.transformer = {
  ...config.transformer,
  babelTransformerPath: require.resolve("react-native-svg-transformer/expo"),
};
config.resolver = {
  ...config.resolver,
  assetExts: config.resolver.assetExts.filter((ext) => ext !== "svg"),
  sourceExts: [...config.resolver.sourceExts, "svg"],
};

config.watchFolders = [projectRoot];

const aliases = {
  "@components": path.resolve(projectRoot, "src/components"),
  "@assets": path.resolve(projectRoot, "src/assets"),
  "@src": path.resolve(projectRoot, "src"),
};

const upstreamResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  for (const [alias, target] of Object.entries(aliases)) {
    if (moduleName === alias || moduleName.startsWith(alias + "/")) {
      return context.resolveRequest(
        context,
        moduleName.replace(alias, target),
        platform
      );
    }
  }
  return upstreamResolveRequest
    ? upstreamResolveRequest(context, moduleName, platform)
    : context.resolveRequest(context, moduleName, platform);
};

module.exports = withNativeWind(config, { input: "./global.css" });																																																																																