import type { NextConfig } from "next";

// This portfolio works on a static host. There is no API key or server to manage.
const config: NextConfig = {
  output: "export",
  devIndicators: false,
  images: { unoptimized: true }
};
export default config;
