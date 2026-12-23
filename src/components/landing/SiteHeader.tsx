"use client";
import Image from "next/image";
import { useState } from "react";
import { UniverseLink } from "@/components/universe/UniverseLink";
const links=[["/#mission","Mission"],["/#advocacy","Advocacy"],["/#star-feed","Star Feed"],["/#hai","HAI"],["/#impact","Impact"]];
export function SiteHeader(){
  const [open,setOpen]=useState(false);
  return <>
  <a className="skip" href="#main">Skip to content</a>
  <header className="nav-shell"><div className="wrap nav">
    <UniverseLink className="brand" href="/#home" onClick={()=>setOpen(false)}><Image src="/assets/webhub-logo.jpeg" alt="WebHub Apps logo" width={48} height={48} unoptimized/><div>The Star Project<small>By WebHub Apps</small></div></UniverseLink>
    <button type="button" className="menu-toggle" aria-controls="site-nav" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>Menu</button>
    <nav className={"nav-links"+(open?" open":"")} id="site-nav" aria-label="Main navigation">
      {links.map(([href,label])=><UniverseLink key={href} href={href} onClick={()=>setOpen(false)}>{label}</UniverseLink>)}
    </nav>
    <UniverseLink className="nav-cta" href="/#join" onClick={()=>setOpen(false)}>Be part of it <span aria-hidden="true">↗</span></UniverseLink>
  </div></header>
  </>;
}
