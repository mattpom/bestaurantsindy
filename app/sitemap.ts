import type { MetadataRoute } from "next";
import { diningGuides } from "./guides/data";
import { neighborhoods } from "./neighborhoods/data";
import { reviewEntries } from "./reviews/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://bestaurantsindy.com";
  return [
    { url: `${base}/say-it-dont-spray-it/trust-me`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/say-it-dont-spray-it/st-elmo-cocktail-sauce-too-hot`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/say-it-dont-spray-it/sakura-japanese-steakhouse`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/`, lastModified: "2026-12-22", changeFrequency: "monthly", priority: 1.0 },
    { url: `${base}/reviews`, lastModified: "2026-12-22", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/photo-buffet`, lastModified: "2026-12-22", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/field-notes`, lastModified: "2026-12-22", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/guides`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/walk-in-cooler`, lastModified: "2026-12-22", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/walk-in-cooler/escape-trick-or-treaters-indianapolis`, lastModified: "2026-12-22", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/walk-in-cooler/thanksgiving-dinner-indianapolis-2026`, lastModified: "2026-12-22", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/neighborhoods`, changeFrequency: "weekly", priority: 0.9 },
    ...diningGuides.map(({ id }) => ({
      url: `${base}/guides/${id}`,
      ...(id === "lunch-under-20" ? { lastModified: "2026-12-22" } : { lastModified: "2026-12-21" }),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...neighborhoods.map(({ id }) => ({
      url: `${base}/neighborhoods/${id}`,
      ...(id === "downtown" ? { lastModified: "2026-12-22" } : { lastModified: "2026-12-21" }),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...reviewEntries.filter(({ slug }, index) => reviewEntries.findIndex(entry => entry.slug === slug) === index).map(({ slug, date }) => ({
      url: `${base}/reviews/${slug}`,
      lastModified: date,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${base}/say-it-dont-spray-it`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/indianapolis-seafood-problem`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/portillos-follow-your-heart`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/the-server-who-doesnt-eat-sushi`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/say-it-dont-spray-it/the-server-who-doesnt-eat-sushi`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/the-best-indy-restaurant-nobody-knows`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/say-it-dont-spray-it/the-best-indy-restaurant-nobody-knows`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/say-it-dont-spray-it/hot-honey-everything`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/say-it-dont-spray-it/takeout-is-a-scam`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/say-it-dont-spray-it/portillos-italian-beef`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/say-it-dont-spray-it/five-guys-is-expensive`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.6 },
  ];
}
