import type { NextConfig } from "next";
const config: NextConfig = {
  compress: false,
  images: { disableStaticImages: true },
  outputFileTracingRoot: process.cwd(),
  webpack(config, { dev, webpack }) {
    config.plugins.push(new webpack.DefinePlugin({ "import.meta.env.DEV": JSON.stringify(dev) }));
    config.module.rules.push({ resourceQuery: /url/, type: "asset/resource" });
    return config;
  },
};
export default config;
