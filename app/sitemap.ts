import type { MetadataRoute } from "next";
import { diningGuides } from "./guides/data";
import { neighborhoods } from "./neighborhoods/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://bestaurantsindy.com";
  return [
    { url: `${base}/say-it-dont-spray-it/sakura-ocean-world-indianapolis-sushi`, lastModified: "2026-11-03", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/reviews`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/photo-buffet`, lastModified: "2026-09-04", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/field-notes`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/guides`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/guides/escape-trick-or-treaters-indianapolis`, lastModified: "2026-10-30", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/guides/thanksgiving-dinner-indianapolis-2026`, lastModified: "2026-10-30", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/neighborhoods`, changeFrequency: "monthly", priority: 0.8 },
    ...diningGuides.map(({ id }) => ({
      url: `${base}/guides/${id}`,
      ...(id === "lunch-under-20" ? {lastModified: "2026-10-25"} : {}),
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
    { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/affiliate-disclosure`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/cookie-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/reviews/mamas-dolsot-bibimbap`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/reviews/yats-half-and-half`, lastModified: "2026-09-04", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/reviews/sean-likes-wingies`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/reviews/i-got-goosed-and-liked-it`, lastModified: "2026-09-01", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/reviews/pork-chop-field-note`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/reviews/ramen-field-note`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/reviews/bagel-field-note`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/reviews/wingman`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/field-notes/crunch-coat-cone`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/out-of-sight-not-out-of-mind`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/out-of-sight-not-out-of-mind/princes-hot-chicken`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/say-it-dont-spray-it`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/say-it-dont-spray-it/indianapolis-seafood-problem`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/say-it-dont-spray-it/portillos-follow-your-heart`, lastModified: "2026-09-04", changeFrequency: "monthly", priority: 0.8 },
  ];
}
