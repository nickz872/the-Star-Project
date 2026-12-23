import Image from "next/image";
import { UniverseLink } from "@/components/universe/UniverseLink";
export function Hero() {
  return (
    <section id="home" className="hero"><div className="wrap hero-inner">
<div className="hero-copy"><p className="eyebrow brand-tag">Human &amp; AI Collaboration · WebHub Apps</p>
<h1>Every person deserves <span className="gradient">a path forward.</span></h1>
<p className="lead">A digital advocate for life&apos;s challenges. A community that celebrates doing good. A shared mission to make technology meaningful.</p>
<div className="actions"><UniverseLink className="btn primary" href="#advocacy">Discover digital advocacy <span aria-hidden="true">→</span></UniverseLink><UniverseLink className="btn secondary" href="#star-feed">Explore the Star Feed <span aria-hidden="true">↗</span></UniverseLink></div>
<p className="hero-note">Currently in development. Built with purpose, privacy, and human oversight.</p></div>
<figure className="hero-visual"><Image src="/assets/webhub-logo.jpeg" alt="The WebHub Apps signature chrome W surrounded by a blue and violet galaxy" width={1125} height={1090} fetchPriority="high" unoptimized /><figcaption className="visual-label">The WebHub universe</figcaption></figure>
</div></section>
  );
}
