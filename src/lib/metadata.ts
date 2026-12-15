import type { Metadata } from "next";

import { HOME_PATH } from "@/lib/constants";

export const SITE_URL = "https://ondima.ma";
export const SITE_NAME = "Ondima";

export const DEFAULT_TITLE =
  "IPTV Maroc | Abonnement 4K stable sans coupure | Ondima";

export const DEFAULT_DESCRIPTION =
  "IPTV Maroc premium : chaînes live, sport et VOD 4K, anti-freeze et support WhatsApp 24/7. Packs dès 300 DH/an, garantie 45 jours.";

export const OG_IMAGE = {
  url: "/ondima.webp",
  width: 1672,
  height: 941,
  alt: "IPTV Maroc — abonnement premium Ondima, streaming 4K stable 2026",
};

export function absoluteUrl(path = ""): string {
  if (!path || path === "/") return SITE_URL;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

function buildSocialMetadata(
  title: string,
  description: string,
  url: string,
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      locale: "fr_MA",
      url,
      siteName: SITE_NAME,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export function createMetadata({
  title,
  description,
  path = "",
  keywords,
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    // Site monolingue FR : canonical + hreflang alignés sur la même URL
    // pour limiter les « pages en double » où Google choisit une autre canonique.
    alternates: {
      canonical: url,
      languages: {
        fr: url,
        "x-default": url,
      },
    },
    ...buildSocialMetadata(title, description, url),
  };
}

export const HOME_KEYWORDS = [
  "IPTV Maroc",
  "abonnement IPTV Maroc",
  "meilleur IPTV Maroc",
  "fournisseur IPTV Maroc",
  "acheter IPTV Maroc",
  "recharge IPTV Maroc",
  "IPTV 4K Maroc",
  "IPTV HD Maroc",
  "TV Maroc",
  "abonnement TV",
];

/** Réseaux sociaux par défaut. Pas de canonical ici : chaque page la définit. */
export const rootMetadataExtensions: Pick<Metadata, "openGraph" | "twitter"> = {
  ...buildSocialMetadata(
    DEFAULT_TITLE,
    DEFAULT_DESCRIPTION,
    absoluteUrl(HOME_PATH),
  ),
};
