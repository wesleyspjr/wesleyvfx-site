import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Página 404 única para o site todo (src/app/global-not-found.tsx)
    globalNotFound: true,
  },
  // Domínio principal: www.wesleyvfx.com. Quem entrar pelo .com.br é redirecionado (301).
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(www\\.)?wesleyvfx\\.com\\.br" }],
        destination: "https://www.wesleyvfx.com/:path*",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
