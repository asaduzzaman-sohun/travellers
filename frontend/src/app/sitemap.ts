import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const now = new Date();
  const routes = [
    { path: "", priority: 1.0 },
    { path: "/destinations", priority: 0.9 },
    { path: "/tours", priority: 0.9 },
    { path: "/hotels", priority: 0.8 },
    { path: "/tips", priority: 0.8 },
    { path: "/community", priority: 0.8 },
    { path: "/planner", priority: 0.8 },
    { path: "/about", priority: 0.6 },
    { path: "/contact", priority: 0.6 },
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: route.priority,
  }));
}
