/** @type {import('next').NextConfig} */
import { createContentlayerPlugin } from "next-contentlayer";
import withPWA from "next-pwa";

const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["github.com", "opengraph.githubassets.com"],
    formats: ["image/webp"],
  },
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "react-icons",
      "date-fns",
      "framer-motion",
    ],
  },
};

const withContentlayer = createContentlayerPlugin({
  // Additional Contentlayer config options
});

const withPWAConfig = withPWA({
  dest: "public",
  // Fetched only on a festival, so not worth precaching for every visitor.
  publicExcludes: ["!noprecache/**/*", "!festive/**/*"],
  disable: process.env.NODE_ENV === "development",
  register: true,
  skipWaiting: true,
});

export default withPWAConfig(withContentlayer(nextConfig));
