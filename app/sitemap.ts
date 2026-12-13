import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/caseStudies";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/landing/",
    "/work/",
    "/about/",
    "/the-case-for-deployment-strategists/",
    ...caseStudies.map((study) => `/work/${study.slug}/`),
  ];

  return paths.map((path) => ({ url: `https://vyomeshiyengar.com${path}` }));
}
