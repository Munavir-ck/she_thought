import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: ["styles-trek-gotten-armstrong.trycloudflare.com", "*.trycloudflare.com", "127.0.0.1", "192.168.220.121"],
  turbopack: { root: process.cwd() },
};

export default config;
