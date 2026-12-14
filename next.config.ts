import type { NextConfig } from "next";

const config: NextConfig = {
  turbopack: { root: __dirname },
  output: "export",
  trailingSlash: true,
};

export default config;