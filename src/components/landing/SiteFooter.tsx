import Image from "next/image";
import { UniverseLink } from "@/components/universe/UniverseLink";
export function SiteFooter(){
  return <footer className="footer"><div className="wrap">
    <div><UniverseLink className="brand" href="/#home"><Image src="/assets/webhub-logo.jpeg" width={48} height={48} alt="WebHub Apps logo" unoptimized/><div>The Star Project<small>By WebHub Apps</small></div></UniverseLink><p className="copyright">A WebHub Apps initiative · HAI · 2026</p></div>
    <nav className="foot-links" aria-label="Footer navigation">
      <UniverseLink href="/#principles">Principles</UniverseLink><UniverseLink href="/#faq">FAQ</UniverseLink><UniverseLink href="/founder">Founder</UniverseLink><UniverseLink href="/about">About HAI</UniverseLink><UniverseLink href="/star-feed">Star Feed preview</UniverseLink><UniverseLink href="/dashboard">My Star (future)</UniverseLink>
      <a href="https://github.com/nickz872/the-Star-Project">GitHub</a><a href="https://www.webhubapps.com">WebHub Apps</a>
    </nav>
  </div></footer>;
}
