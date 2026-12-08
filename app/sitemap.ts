import type { MetadataRoute } from "next";

const ORIGIN = "https://www.fvjoinery.co.uk";

/* Every page on the site, so search engines find them without relying on links. */
const PATHS = ["/", "/services", "/work", "/about", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({
    url: `${ORIGIN}${path === "/" ? "" : path}`,
    priority: path === "/" ? 1 : path === "/privacy" ? 0.2 : 0.8,
  }));
}
