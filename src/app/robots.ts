import type {MetadataRoute} from "next";
import {ORIGIN,privatePaths} from "@/lib/seo";
export default function robots():MetadataRoute.Robots{
  return {rules:{userAgent:"*",allow:"/",disallow:[...privatePaths]},sitemap:ORIGIN+"/sitemap.xml",host:ORIGIN};
}
