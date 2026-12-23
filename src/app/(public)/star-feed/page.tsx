import {StarFeedPreview} from "@/components/landing/StarFeedPreview";
import {JsonLd} from "@/components/JsonLd";
import {UniverseLink} from "@/components/universe/UniverseLink";
import {organization,founder,website,application,publicMetadata} from "@/lib/seo";
export const metadata=publicMetadata("/star-feed","Star Feed — Illustrative Community Preview","Explore an illustrative concept preview of The Star Project's community recognition experience. No real user posts are shown.");
export default function StarFeed(){
  return <main id="main" className="content-page"><div className="wrap">
    <JsonLd data={{"@context":"https://schema.org","@graph":[organization,founder,website,application]}}/>
    <p className="eyebrow">Illustrative preview</p><h1>The Star Feed</h1>
    <p>The future community will celebrate good work, human and AI-assisted collaboration, and meaningful achievements. These examples are fictional; reactions remain local to this page and are not published or stored.</p>
    <div style={{maxWidth:640}}><StarFeedPreview/></div>
    <div className="actions"><UniverseLink className="btn secondary" href="/#star-feed">Return to the landing page</UniverseLink></div>
  </div></main>;
}
