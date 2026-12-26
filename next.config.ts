import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Off on purpose. It would keep pages alive in the background, so a page opened again through a link
  // would still show the old weight or a half-written message. lib/visit.ts does this only for going back.
  cacheComponents: false,
};

export default nextConfig;
