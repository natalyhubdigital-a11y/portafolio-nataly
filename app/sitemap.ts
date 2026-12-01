import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: getSiteUrl(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${getSiteUrl()}/radar`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
