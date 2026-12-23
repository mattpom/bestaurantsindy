import type { MetadataRoute } from "next";
import { diningGuides } from "./guides/data";
import { neighborhoods } from "./neighborhoods/data";
import { reviewEntries } from "./reviews/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://bestaurantsindy.com";
  return [
    { url: `${base}/say-it-dont-spray-it/st-elmo-cocktail-sauce-too-hot`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/say-it-dont-spray-it/sakura-ocean-world-indianapolis-sushi`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/`, lastModified: "2026-12-23", changeFrequency: "daily", priority: 1 },
    { url: `${base}/reviews`, lastModified: "2026-12-21", changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/photo-buffet`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/field-notes`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/guides`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/walk-in-cooler`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/walk-in-cooler/escape-tricks`, lastModified: "2026-12-19", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/walk-in-cooler/thanksgiving-2026`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/neighborhoods`, changeFrequency: "monthly", priority: 0.8 },
    ...diningGuides.map(({ id }) => ({
      url: `${base}/guides/${id}`,
      ...(id === "lunch-under-20" ? { lastModified: "2026-12-22" } : { lastModified: "2026-12-21" }),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...neighborhoods.map(({ id }) => ({
      url: `${base}/neighborhoods/${id}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/editorial-policy`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/privacy`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/terms`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/affiliate-disclosure`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/cookie-policy`, changeFrequency: "monthly", priority: 0.8 },
    ...reviewEntries.map(({ href, publishedAt }) => ({
      url: `${base}${href}`,
      lastModified: publishedAt.slice(0, 10),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${base}/reviews/i-got-goosed-and-liked-it`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/reviews/sean-likes-wingies`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/field-notes/crunch-coat-cone`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/out-of-sight-not-out-of-mind`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/out-of-sight-not-out-of-mind/princes-hot-chicken`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/say-it-dont-spray-it`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/say-it-dont-spray-it/indianapolis-seafood-problem`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/say-it-dont-spray-it/portillos-follow-your-heart`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/say-it-dont-spray-it/the-server-who-doesnt-eat-sushi`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.8 },
  ];
}
