export const SITE_URL = "https://bestaurantsindy.com";

export function ArticleJsonLd({
  headline,
  description,
  path,
  image,
}: {
  headline: string;
  description: string;
  path: string;
  image?: string;
}) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: `${SITE_URL}${path}`,
    mainEntityOfPage: `${SITE_URL}${path}`,
    author: { "@type": "Person", name: "Sean Matthews" },
    publisher: { "@type": "Organization", name: "BestaurantsIndy", url: SITE_URL },
  };
  if (image) {
    data.image = [image.startsWith("http") ? image : `${SITE_URL}${image}`];
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
