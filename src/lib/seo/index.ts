import type { Metadata } from "next";
export const ORIGIN="https://starproject.webhubapps.com";
export const PROJECT_NAME="The Star Project";
export const FOUNDER="Nicolas Zapater-Lamadrid";
export const PROFILE_URL="https://github.com/nickz872";
export const REPO_URL="https://github.com/nickz872/the-Star-Project";
export const BRAND_URL="https://www.webhubapps.com";
export const DESCRIPTION="The Star Project is a WebHub Apps initiative for digital advocacy, social impact, recognition, and Human and AI Collaboration.";
export const publicPaths=["/","/founder","/about","/star-feed"] as const;
export const privatePaths=["/auth","/dashboard","/advocate","/resources","/actions","/calendar","/settings","/moderation","/api"] as const;

export function publicMetadata(path:(typeof publicPaths)[number],title:string,description:string):Metadata{
  const url=new URL(path,ORIGIN).toString();
  return { title, description, alternates:{canonical:url}, robots:{index:true,follow:true},
    openGraph:{type:"website",siteName:PROJECT_NAME,url,title,description,images:[{url:ORIGIN+"/assets/webhub-logo.jpeg",alt:"WebHub Apps cosmic logo"}]},
    twitter:{card:"summary_large_image",title,description,images:[ORIGIN+"/assets/webhub-logo.jpeg"]}};
}
export const privateMetadata:Metadata={robots:{index:false,follow:false},other:{"googlebot":"noindex, nofollow"}};

export const organization={"@type":"Organization","@id":BRAND_URL+"/#organization",name:"WebHub Apps",url:BRAND_URL,logo:ORIGIN+"/assets/webhub-logo.jpeg"};
export const founder={"@type":"Person","@id":ORIGIN+"/founder#person",name:FOUNDER,alternateName:"Nick",url:ORIGIN+"/founder",jobTitle:"Creator and product director",sameAs:[PROFILE_URL],worksFor:{"@id":organization["@id"]}};
export const website={"@type":"WebSite","@id":ORIGIN+"/#website",name:PROJECT_NAME,url:ORIGIN,publisher:{"@id":organization["@id"]},creator:{"@id":founder["@id"]}};
export const application={"@type":"WebApplication","@id":ORIGIN+"/#webapp",name:PROJECT_NAME,url:ORIGIN,description:"A digital advocacy and community recognition project in development. The public site is an introduction and illustrative preview, not an operational service.",applicationCategory:"SocialNetworkingApplication",operatingSystem:"Web browser",creator:{"@id":founder["@id"]},publisher:{"@id":organization["@id"]}};
export const faqEntries=[
 ["Is The Star Project available to use today?","Not yet. The Star Project is in its founding and development stage. This site explains our vision; it does not currently process real cases, applications, or user posts."],
 ["Will AI make decisions on my behalf?","No. AI is designed to assist with research, organization and preparation. People retain control, and consequential actions require human review and authorization."],
 ["Can the platform replace a case manager or professional?","No. Our goal is to extend access and support existing services, not replace qualified social, medical, legal or emergency professionals."],
 ["How will the Star Feed protect privacy?","We plan to prioritize consent, moderation and personal data protection. People should be able to celebrate contributions without revealing private information or exploiting vulnerable individuals."],
 ["How is the project connected to WebHub Apps?","The Star Project is a WebHub Apps social-impact initiative. It shares our HAI values while sitting alongside commercial applications in our dual-purpose model."]
] as const;
export const faq={"@type":"FAQPage","@id":ORIGIN+"/#faq",mainEntity:faqEntries.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))};
