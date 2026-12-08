/** @type {import('next').NextConfig} */
const nextConfig = {
  // Statik export: `next build` sonrası `out/` klasörü oluşur.
  // Vercel/Netlify/GitHub Pages gibi ortamlara doğrudan deploy edilebilir.
  output: "export",

  // Statik export'ta Next.js Image Optimization sunucusu çalışmadığından
  // görseller optimize edilmeden servis edilir. `next/image` bileşeni yine de
  // lazy-loading, doğru boyutlandırma ve layout-shift önleme sağlar.
  images: {
    unoptimized: true,
  },

  // Sondaki slash'lar statik host'larda daha tutarlı yönlendirme sağlar.
  trailingSlash: true,

  reactStrictMode: true,
};

export default nextConfig;
