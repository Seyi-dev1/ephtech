import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { caseStudies } from "@/lib/case-studies";
import { companyServices } from "@/lib/company";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly" | "yearly";
  }> = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/projects", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/board", priority: 0.7, changeFrequency: "monthly" },
    ...companyServices.map((service) => ({
      path: `/services/${service.slug}`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
    ...caseStudies.map((study) => ({
      path: `/projects/${study.slug}`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
