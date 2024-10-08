/** @type {import('next').NextConfig} */
import { createContentlayerPlugin } from "next-contentlayer";
import withPWA from "next-pwa";

const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["github.com", "opengraph.githubassets.com"],
  },
};

const withContentlayer = createContentlayerPlugin({
  // Additional Contentlayer config options
});

const withPWAConfig = withPWA({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  register: true,
  skipWaiting: true,
});

export default withPWAConfig(withContentlayer(nextConfig));
