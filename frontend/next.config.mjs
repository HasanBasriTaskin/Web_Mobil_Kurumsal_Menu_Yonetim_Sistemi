import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PRIVATE_PATHS = [
  '/admin',
  '/user',
  '/reset-password',
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  distDir: '.next',
  // Turbopack root dizinini belirt (Next.js 16 için doğru format)
  turbopack: {
    root: __dirname,
  },
  // Keep signed-in pages out of search results. They must not be blocked in robots.txt,
  // otherwise crawlers never see this header.
  async headers() {
    return PRIVATE_PATHS.map((path) => ({
      source: `${path}/:rest*`,
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
    }));
  },
};

export default nextConfig;
