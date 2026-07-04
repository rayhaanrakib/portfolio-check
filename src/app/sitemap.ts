import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://rakibul-islam-rayhan.vercel.app"; // TODO: update with real domain

  return [
    { url: `${base}/`, lastModified: new Date() },
    { url: `${base}/resume`, lastModified: new Date() },
  ];
}
