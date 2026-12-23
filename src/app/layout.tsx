import type {Metadata,Viewport} from "next";
import type {ReactNode} from "react";
import "@/styles/globals.css";
import "@/styles/auth.css";
import {UniverseTransitionProvider} from "@/components/universe/UniverseTransitionProvider";
import {ORIGIN,DESCRIPTION,PROJECT_NAME} from "@/lib/seo";
export const metadata:Metadata={
  metadataBase:new URL(ORIGIN),
  title:{default:PROJECT_NAME,template:"%s | The Star Project"},
  description:DESCRIPTION,
  icons:{icon:"/assets/mark.svg"},
  verification:process.env.NEXT_PUBLIC_GSC_VERIFICATION?{google:process.env.NEXT_PUBLIC_GSC_VERIFICATION}:undefined,
};
export const viewport:Viewport={width:"device-width",initialScale:1,viewportFit:"cover",themeColor:"#03040C",colorScheme:"dark"};
export default function RootLayout({children}:{children:ReactNode}){
  return <html lang="en"><body><UniverseTransitionProvider>{children}</UniverseTransitionProvider></body></html>;
}
