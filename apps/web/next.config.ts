import path from "node:path";
import type { NextConfig } from "next";

const safeAreaWeb = path.join(process.cwd(), "lib/safe-area-web.tsx");
const assetRegistry = path.join(process.cwd(), "lib/asset-registry.ts");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  agentRules: false,
  transpilePackages: [
    "@habitto/shared",
    "@habitto/api",
    "@habitto/ui",
    "nativewind",
    "react-native-web",
    "react-native-css-interop",
    "react-native-svg",
  ],
  turbopack: {
    resolveAlias: {
      "react-native": "react-native-web",
      "react-native-safe-area-context": "./lib/safe-area-web.tsx",
      "@react-native/assets-registry/registry": "./lib/asset-registry.ts",
    },
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias ?? {}),
      "react-native$": "react-native-web",
      "react-native-safe-area-context": safeAreaWeb,
      "@react-native/assets-registry/registry": assetRegistry,
    };
    config.resolve.extensions = [
      ".web.tsx",
      ".web.ts",
      ".web.jsx",
      ".web.js",
      ...(config.resolve.extensions ?? []),
    ];
    return config;
  },
};

export default nextConfig;
