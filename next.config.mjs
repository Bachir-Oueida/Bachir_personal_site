/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // /blogs duplicated /blog. Keep one canonical tree.
      { source: "/blogs", destination: "/blog", permanent: true },
      { source: "/blogs/:slug", destination: "/blog/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
