/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // static files for GitHub Pages
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
