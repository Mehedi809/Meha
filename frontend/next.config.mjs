const backend = process.env.BACKEND_URL
  || (process.env.BACKEND_HOSTPORT ? `http://${process.env.BACKEND_HOSTPORT}` : 'http://127.0.0.1:8000');

/** @type {import('next').NextConfig} */
const nextConfig = {
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      { source: '/api/:path*', destination: `${backend}/api/:path*/` },
      { source: '/admin', destination: `${backend}/admin/` },
      { source: '/admin/:path*', destination: `${backend}/admin/:path*/` },
      { source: '/static/:path*', destination: `${backend}/static/:path*` },
    ];
  },
};

export default nextConfig;
