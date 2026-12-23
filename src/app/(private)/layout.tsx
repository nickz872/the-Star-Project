import type {ReactNode} from "react";
import {privateMetadata} from "@/lib/seo";
export const metadata=privateMetadata;
export default function PrivateBoundary({children}:{children:ReactNode}){return children;}
