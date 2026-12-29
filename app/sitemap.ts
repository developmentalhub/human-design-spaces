import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://humandesignspaces.com";

  const pages = [
    "",
    "/consultancy",
    "/hospitality",
    "/healthcare",
    "/aged-care",
    "/education",
    "/portfolio",
    "/about",
    "/assessment-tools",
    "/enquiries",
    "/privacy",
  ];

  return pages.map((page) => ({
    url: baseUrl + page,
  }));
}