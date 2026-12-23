import type {MetadataRoute} from "next";
import {ORIGIN,publicPaths} from "@/lib/seo";
export default function sitemap():MetadataRoute.Sitemap{
  return publicPaths.map(path=>({url:new URL(path,ORIGIN).toString()}));
}
