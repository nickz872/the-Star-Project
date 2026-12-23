"use client";
import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { useUniverseTransition } from "./UniverseTransitionProvider";
type Props=AnchorHTMLAttributes<HTMLAnchorElement>&{href:string};
export function UniverseLink({href,onClick,children,...props}:Props){
  const navigate=useUniverseTransition();
  function handle(e:MouseEvent<HTMLAnchorElement>){
    onClick?.(e);
    if(e.defaultPrevented||!navigate||e.button!==0||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||props.target==="_blank"||props.download)return;
    const url=new URL(href,location.href);
    if(url.origin!==location.origin)return;
    e.preventDefault();
    const rect=e.currentTarget.getBoundingClientRect();
    navigate(href,{x:rect.x+rect.width/2,y:rect.y+rect.height/2});
  }
  // Native href deliberately preserves no-JS, modified-click and crawlable link behavior.
  return <a {...props} href={href} onClick={handle}>{children}</a>;
}
