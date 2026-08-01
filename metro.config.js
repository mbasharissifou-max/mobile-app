// metro.config.js
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");
const path = require("path");

const config = getDefaultConfig(__dirname);

// ─── SVG Transformer ────────────────────────────────────────────────
config.transformer.babelTransformerPath = require.resolve(
  "react-native-svg-transformer"
);

config.resolver.assetExts = config.resolver.assetExts.filter(
  (ext) => ext !== "svg"
);

config.resolver.sourceExts.push("svg");

// ─── Path Aliases ───────────────────────────────────────────────────
const projectRoot = __dirname;

config.watchFolders = [projectRoot];

config.resolver.resolveRequest = (context, moduleName, platform) => {
  // Handle @components alias
  if (moduleName.startsWith("@components")) {
    const updatedModuleName = moduleName.replace(
      "@components",
      path.resolve(projectRoot, "components")
    );
    return context.resolveRequest(
      context,
      updatedModuleName,
      platform
    );
  }

  // Handle @assets alias
  if (moduleName.startsWith("@assets")) {
    const updatedModuleName = moduleName.replace(
      "@assets",
      path.resolve(projectRoot, "assets")
    );
    return context.resolveRequest(
      context,
      updatedModuleName,
      platform
    );
  }

  // Handle @/ root alias
  if (moduleName.startsWith("@/")) {
    const updatedModuleName = moduleName.replace(
      "@/",
      path.resolve(projectRoot) + "/"
    );
    return context.resolveRequest(
      context,
      updatedModuleName,
      platform
    );
  }

  // Fall back to default resolution
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = withNativeWind(config, {
  input: "./global.css",
});