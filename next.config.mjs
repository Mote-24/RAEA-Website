/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Removed pages: send old links and bookmarks to Contact instead of a 404.
  async redirects() {
    return ["/get-involved", "/resources", "/alumni"].map((source) => ({
      source,
      destination: "/contact",
      permanent: true,
    }));
  },
};
export default nextConfig;
