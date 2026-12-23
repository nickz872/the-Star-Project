import { UniverseLink } from "@/components/universe/UniverseLink";
export function Mission() {
  return (
    <section id="mission" className="section"><div className="wrap"><div className="section-heading"><p className="eyebrow">Our mission</p><h2>Make it easier to find help.<br />Make doing good visible.</h2><p>Behind every application, appointment and unanswered call is a person who deserves a fair chance. We want to bridge the distance between people and the support that already exists.</p></div>
<div className="cards-2"><article className="feature"><div className="symbol" aria-hidden="true">↗</div><h3>Digital Advocacy</h3><p>Help individuals discover resources, navigate systems, understand documents and coordinate next steps. Human-led decisions, supported by AI.</p><UniverseLink className="text-link" href="#advocacy">Meet your digital advocate <span aria-hidden="true">→</span></UniverseLink></article><article className="feature"><div className="symbol" aria-hidden="true">✦</div><h3>The Star Feed</h3><p>Celebrate acts of kindness, accomplishments, community improvements and meaningful human–AI collaborations. Let good work inspire more good work.</p><UniverseLink className="text-link" href="#star-feed">See how recognition works <span aria-hidden="true">→</span></UniverseLink></article></div></div></section>
  );
}
