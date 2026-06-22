/** @type {import('next-sitemap').IConfig} */

module.exports = {
  siteUrl: "https://gopalverma.com",
  changefreq: "daily",
  priority: 1.0,
  sitemapSize: 5000,
  generateRobotsTxt: true,
  exclude: ["/server-sitemap.xml"],
  // Default transformation function
  transform: async (config, path) => {
    return {
      loc: path, // => this will be exported as http(s)://<config.siteUrl>/<path>
      changefreq: config.changefreq,
      priority: config.priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      alternateRefs: config.alternateRefs ?? [],
    };
  },
  robotsTxtOptions: {
    additionalSitemaps: [
      "https://gopalverma.com/server-sitemap.xml", // Add your server-side sitemap here
    ],
  },
  outDir: "./public",
};
