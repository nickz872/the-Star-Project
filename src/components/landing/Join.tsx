import { UniverseLink } from "@/components/universe/UniverseLink";

export function Join() {
  return (
    <section id="join" className="cta"><div className="wrap"><p className="eyebrow">Be part of the journey</p><h2>Let&apos;s make doing good<br /><span className="gradient">something worth celebrating.</span></h2><p>Follow the project&apos;s development, share your ideas, and help shape the future of Human and AI Collaboration.</p><div className="actions"><a className="btn primary" href="https://github.com/nickz872/the-Star-Project">Explore the project on GitHub <span aria-hidden="true">↗</span></a><a className="btn secondary" href="https://webhubapps.com">Visit WebHub Apps <span aria-hidden="true">↗</span></a></div><p className="hero-note">Created and directed by <UniverseLink href="/founder">Nicolas Zapater-Lamadrid</UniverseLink> · <UniverseLink href="/about">Learn about HAI</UniverseLink>.</p></div></section>
  );
}
