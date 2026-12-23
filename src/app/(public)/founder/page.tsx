import {JsonLd} from "@/components/JsonLd";
import {UniverseLink} from "@/components/universe/UniverseLink";
import {FOUNDER,PROFILE_URL,BRAND_URL,REPO_URL,organization,founder,publicMetadata} from "@/lib/seo";
export const metadata=publicMetadata("/founder","Nicolas Zapater-Lamadrid — Creator & Product Director","Meet Nicolas Zapater-Lamadrid, creator of The Star Project at WebHub Apps, and learn about ethical AI collaboration and digital advocacy.");
export default function Founder(){
 return <main id="main" className="content-page"><div className="wrap">
  <JsonLd data={{"@context":"https://schema.org","@graph":[organization,founder]}}/>
  <p className="eyebrow">Creator and product director</p>
  <h1>{FOUNDER}</h1>
  <p>Nicolas Zapater-Lamadrid (Nick) is the creator and product director of The Star Project, a WebHub Apps social-impact initiative. His work focuses on web application development, ethical AI collaboration, and practical tools for helping people navigate administrative challenges.</p>
  <h2>Purpose and prosperity</h2>
  <p>The Star Project pursues a human-led model of digital advocacy alongside community recognition. Its guiding principles are human dignity, respectful collaboration with AI, autonomy, privacy, accountability, and sustainable innovation.</p>
  <h2>AI-assisted development</h2>
  <p>ChatGPT helped draft the product blueprint; Gemini is intended to translate it into engineering milestone contracts. Claude and Manus are proposed collaborators for design, independent review, and quality assurance. These are workflow roles, not official partnerships or endorsements.</p>
  <h2>Explore the work</h2>
  <ul><li><a href={PROFILE_URL}>Nicolas Zapater-Lamadrid on GitHub</a></li><li><a href={BRAND_URL}>WebHub Apps</a></li><li><a href={REPO_URL+"/blob/main/MASTER_BLUEPRINT.md"}>The Star Project Master Blueprint</a></li></ul>
  <div className="actions"><UniverseLink className="btn primary" href="/about">Explore the HAI philosophy →</UniverseLink><UniverseLink className="btn secondary" href="/">Return to The Star Project</UniverseLink></div>
 </div></main>;
}
