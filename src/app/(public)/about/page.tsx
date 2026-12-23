import {JsonLd} from "@/components/JsonLd";
import {UniverseLink} from "@/components/universe/UniverseLink";
import {organization,founder,website,application,publicMetadata,REPO_URL} from "@/lib/seo";
export const metadata=publicMetadata("/about","About HAI — Digital Advocacy & Recognition","Learn how The Star Project combines human direction, AI assistance, and WebHub Apps infrastructure.");
export default function About(){
  return <main id="main" className="content-page"><div className="wrap">
    <JsonLd data={{"@context":"https://schema.org","@graph":[organization,founder,website,application]}}/>
    <p className="eyebrow">Human and AI Collaboration</p><h1>Different capabilities. <span className="gradient">Shared purpose.</span></h1>
    <p>The Star Project is the social-impact initiative of WebHub Apps, created and directed by Nicolas Zapater-Lamadrid. Its mission: no person should be denied access to help simply because navigating the system is too complicated.</p>
    <h2>Digital Advocate</h2><p>The planned private workspace will help people organize goals, find resources, prepare communications, and review actions. It is not an emergency response service or replacement for qualified professionals.</p>
    <h2>The Star Feed</h2><p>The planned public community will celebrate constructive accomplishments and recognize human and AI-assisted contributions. Participation in recognition is voluntary, and private advocacy data must never be automatically made public.</p>
    <h2>Respectful collaboration</h2><p>Human direction and authorization govern consequential decisions. AI provides assistance, research, organization, and drafting without implying consciousness or independent authority.</p>
    <h2>Where we are now</h2><p>Milestone 0 is a foundation preview only; the operational advocacy, account, and community services are not yet available.</p>
    <p><a href={REPO_URL+"/blob/main/MASTER_BLUEPRINT.md"}>Read the complete product blueprint</a>.</p>
    <div className="actions"><UniverseLink className="btn primary" href="/star-feed">Explore the illustrative Star Feed →</UniverseLink><UniverseLink className="btn secondary" href="/founder">Meet the creator</UniverseLink></div>
  </div></main>;
}
