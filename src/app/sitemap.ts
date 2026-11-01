import type { MetadataRoute } from "next";

import { publishedPosts } from "@/lib/blog";
import { LANDING_PATH, PRICING_PATH } from "@/lib/constants";
import { legalNav } from "@/lib/navigation";
import { absoluteUrl } from "@/lib/metadata";

type SitemapEntry = MetadataRoute.Sitemap[number];

type SitemapRoute = {
  path: string;
  priority: number;
  changeFrequency: NonNullable<SitemapEntry["changeFrequency"]>;
};

/**
 * URLs indexables uniquement.
 * La racine `/`, `/tv` et `/iptv` redirigent vers `/pro` et ne sont pas listées.
 * `/iptv-maroc` redirige vers `/iboplayer`.
 * `/abonnement-iptv`, `/tarifs` et `/abonnement-iptv-maroc` redirigent vers `/abonnement-iptv-pro`.
 */
const SITEMAP_ROUTES: SitemapRoute[] = [
  { path: "/pro", priority: 1.0, changeFrequency: "daily" },
  { path: LANDING_PATH, priority: 0.95, changeFrequency: "weekly" },
  { path: PRICING_PATH, priority: 0.9, changeFrequency: "weekly" },
  { path: "/fonctionnalites", priority: 0.8, changeFrequency: "weekly" },
  { path: "/guide", priority: 0.8, changeFrequency: "weekly" },
  { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
  { path: "/sitemap-html", priority: 0.7, changeFrequency: "monthly" },
  ...legalNav.map((item) => ({
    path: item.href,
    priority: 0.3,
    changeFrequency: "yearly" as const,
  })),
  ...publishedPosts().map((post) => ({
    path: `/blog/${post.slug}`,
    priority: 0.75,
    changeFrequency: "monthly" as const,
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return SITEMAP_ROUTES.filter(
    (route) =>
      route.path !== "/" &&
      route.path !== "/tv" &&
      route.path !== "/iptv" &&
      route.path !== "/iptv-maroc" &&
      route.path !== "/abonnement-iptv" &&
      route.path !== "/abonnement-iptv-maroc" &&
      route.path !== "/tarifs",
  ).map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
