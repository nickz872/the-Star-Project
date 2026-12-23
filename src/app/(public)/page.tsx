import {Hero} from "@/components/landing/Hero";
import {MissionBand} from "@/components/landing/MissionBand";
import {Mission} from "@/components/landing/Mission";
import {Advocacy} from "@/components/landing/Advocacy";
import {Journey} from "@/components/landing/Journey";
import {FeedSection} from "@/components/landing/FeedSection";
import {Hai} from "@/components/landing/Hai";
import {Principles} from "@/components/landing/Principles";
import {Business} from "@/components/landing/Business";
import {Impact} from "@/components/landing/Impact";
import {FAQ} from "@/components/landing/FAQ";
import {Join} from "@/components/landing/Join";
import {JsonLd} from "@/components/JsonLd";
import {publicMetadata,DESCRIPTION,organization,founder,website,application,faq} from "@/lib/seo";

export const metadata=publicMetadata("/","The Star Project by Nicolas Zapater-Lamadrid",DESCRIPTION);
export default function Home(){
  return <main id="main">
    <JsonLd data={{"@context":"https://schema.org","@graph":[organization,founder,website,application,faq]}}/>
    <Hero/><MissionBand/><Mission/><Advocacy/><Journey/><FeedSection/><Hai/><Principles/><Business/><Impact/><FAQ/><Join/>
  </main>;
}
