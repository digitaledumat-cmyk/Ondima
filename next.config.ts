import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,

  /* Autorise l'accès via IP réseau en dev (évite l'erreur "host" / cross-origin) */
  allowedDevOrigins: [
    "localhost",
    "127.0.0.1",
    "192.168.11.101",
  ],

  images: {
    formats: ["image/webp", "image/avif"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ninoplayer.com",
        pathname: "/**",
      },
    ],
  },

  async redirects() {
    return [
      {
        source: "/guide-installation",
        destination: "/guide",
        permanent: true,
      },
      {
        source: "/iboplayer",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/fr/iptv-maroc",
        permanent: true,
      },
      {
        source: "/iptv",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/fr",
        permanent: true,
      },
      {
        source: "/tv",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/fr",
        permanent: true,
      },
      {
        source: "/abonnement-iptv-pro",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/abonnement-iptv-maroc",
        permanent: true,
      },
      {
        source: "/abonnement-iptv",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/abonnement-iptv-maroc",
        permanent: true,
      },
      {
        source: "/tarifs",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/abonnement-iptv-maroc",
        permanent: true,
      },
      {
        source: "/",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/fr",
        permanent: true,
      },
      {
        source: "/pro",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/fr",
        permanent: true,
      },
      {
        source: "/iptv-maroc",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/fr/iptv-maroc",
        permanent: true,
      },
      {
        source: "/guide-installation",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/guide",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/:path*",
        permanent: true,
      },
      {
        source: "/iboplayer",
        destination: "/fr/iptv-maroc",
        permanent: true,
      },
      {
        source: "/iptv-maroc",
        destination: "/fr/iptv-maroc",
        permanent: true,
      },
      {
        source: "/iptv",
        destination: "/fr",
        permanent: true,
      },
      {
        source: "/tv",
        destination: "/fr",
        permanent: true,
      },
      {
        source: "/pro",
        destination: "/fr",
        permanent: true,
      },
      {
        source: "/abonnement-iptv-pro",
        destination: "/abonnement-iptv-maroc",
        permanent: true,
      },
      {
        source: "/abonnement-iptv",
        destination: "/abonnement-iptv-maroc",
        permanent: true,
      },
      {
        source: "/tarifs",
        destination: "/abonnement-iptv-maroc",
        permanent: true,
      },
      {
        source: "/",
        destination: "/fr",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
