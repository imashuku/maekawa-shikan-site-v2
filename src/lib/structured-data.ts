import { siteConfig } from "@/content/site";
import { SITE_NAME, SITE_URL } from "@/lib/metadata";

export const entityIds = {
  website: `${SITE_URL}/#website`,
  publisher: `${SITE_URL}/#publisher`,
  person: `${SITE_URL}/profile#person`,
} as const;

export const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": entityIds.website,
      url: SITE_URL,
      name: siteConfig.brand,
      alternateName: SITE_NAME,
      inLanguage: "ja",
      publisher: { "@id": entityIds.publisher },
    },
    {
      "@type": "Organization",
      "@id": entityIds.publisher,
      name: siteConfig.brand,
      url: SITE_URL,
      description: siteConfig.description,
    },
  ],
};

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbStructuredData(items: readonly BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, `${SITE_URL}/`).href,
    })),
  };
}
