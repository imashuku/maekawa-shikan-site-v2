import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/metadata";
import { stories } from "@/lib/stories";
import { publicEvents } from "@/lib/public-events";
import { pagePath as tarobo0131Path } from "@/content/tarobo-lecture-0131";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/online",
    "/real",
    "/profile",
    "/publication",
    "/activities",
    "/tarobo",
    "/notogawa",
    // 1/31 総集編は publicEvents（/events/[slug]）ではなく専用の静的ルート
    tarobo0131Path,
    "/contact",
  ];

  return [
    ...staticPaths.map((path) => ({
      url: `${SITE_URL}${path}`,
    })),
    ...stories.map((story) => ({
      url: `${SITE_URL}/story/${story.slug}`,
      lastModified: story.updatedAt,
    })),
    ...publicEvents.map((event) => ({
      url: `${SITE_URL}/events/${event.slug}`,
    })),
  ];
}
