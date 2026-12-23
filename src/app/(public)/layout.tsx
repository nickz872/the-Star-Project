import type {ReactNode} from "react";
import {SiteHeader} from "@/components/landing/SiteHeader";
import {SiteFooter} from "@/components/landing/SiteFooter";
export default function PublicLayout({children}:{children:ReactNode}){
  return <><SiteHeader/>{children}<SiteFooter/></>;
}
