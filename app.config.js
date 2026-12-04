const IS_DEV = Boolean(process.env.APP_VARIANT);
const DISTRIBUTION_CHANNEL =
  process.env.APP_DISTRIBUTION === "playstore" ? "playstore" : "github";

module.exports = ({ config }) => {
  const plugins = (config.plugins ?? []).filter(
    (plugin) =>
      IS_DEV || !(typeof plugin === "string" && plugin === "expo-dev-client"),
  );

  const buildPropertiesIndex = plugins.findIndex(
    (plugin) => Array.isArray(plugin) && plugin[0] === "expo-build-properties",
  );
  if (buildPropertiesIndex >= 0) {
    const [name, options] = plugins[buildPropertiesIndex];
    plugins[buildPropertiesIndex] = [
      name,
      {
        ...options,
        android: {
          ...options.android,
          buildArchs: IS_DEV ? ["arm64-v8a", "x86_64"] : ["arm64-v8a"],
        },
      },
    ];
  }

  return {
    ...config,
    name: IS_DEV ? "ERIVO AI Voice Cleaner (Dev)" : "ERIVO AI Voice Cleaner",
    slug: "erivo-ai-voice-cleaner",
    version: "1.0.0",
    scheme: "erivo-voice-cleaner",
    plugins,
    android: {
      ...config.android,
      package: IS_DEV
        ? "com.erivo.aivoicecleaner.dev"
        : "com.erivo.aivoicecleaner",
    },
    extra: {
      ...config.extra,
      distributionChannel: DISTRIBUTION_CHANNEL,
    },
  };
};
