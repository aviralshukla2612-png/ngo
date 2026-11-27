/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  experimental: {
    optimizePackageImports: ['lucide-react', 'recharts', 'jspdf', 'jspdf-autotable', 'framer-motion'],
  },
};

module.exports = nextConfig;
