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
        source: "/iptv-maroc",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/iboplayer",
        permanent: true,
      },
      {
        source: "/iptv",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/pro",
        permanent: true,
      },
      {
        source: "/tv",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/pro",
        permanent: true,
      },
      {
        source: "/abonnement-iptv-maroc",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/abonnement-iptv-pro",
        permanent: true,
      },
      {
        source: "/abonnement-iptv",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/abonnement-iptv-pro",
        permanent: true,
      },
      {
        source: "/tarifs",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/abonnement-iptv-pro",
        permanent: true,
      },
      {
        source: "/",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/pro",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ondima.ma" }],
        destination: "https://ondima.ma/:path*",
        permanent: true,
      },
      {
        source: "/iptv-maroc",
        destination: "/iboplayer",
        permanent: true,
      },
      {
        source: "/iptv",
        destination: "/pro",
        permanent: true,
      },
      {
        source: "/tv",
        destination: "/pro",
        permanent: true,
      },
      {
        source: "/abonnement-iptv-maroc",
        destination: "/abonnement-iptv-pro",
        permanent: true,
      },
      {
        source: "/abonnement-iptv",
        destination: "/abonnement-iptv-pro",
        permanent: true,
      },
      {
        source: "/tarifs",
        destination: "/abonnement-iptv-pro",
        permanent: true,
      },
      {
        source: "/",
        destination: "/pro",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
