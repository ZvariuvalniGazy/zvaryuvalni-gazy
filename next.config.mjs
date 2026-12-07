/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [{ source: "/marshrut", destination: "/marshrut.html" }];
  },
};
export default nextConfig;
