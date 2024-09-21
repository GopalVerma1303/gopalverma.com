/** @type {import('next').NextConfig} */
import { createContentlayerPlugin } from "next-contentlayer";

const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["github.com", "opengraph.githubassets.com"],
  },
};

const withContentlayer = createContentlayerPlugin({
  // Additional Contentlayer config options
});

export default withContentlayer(nextConfig);
