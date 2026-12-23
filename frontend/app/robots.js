const SITE = 'https://corporatemenusystem.taskinnovation.net';

export default function robots() {
  return {
    // Private pages stay crawlable so bots can read their X-Robots-Tag: noindex (next.config.mjs).
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
