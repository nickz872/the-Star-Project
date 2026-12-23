import type {ReactNode} from "react";
import {headers} from "next/headers";
import {redirect} from "next/navigation";
import {privateMetadata} from "@/lib/seo";
import {createClient} from "@/lib/supabase/server";
import {currentIdentity} from "@/lib/supabase/identity";
import {authPath,workspaceDestination} from "@/lib/supabase/redirect";
import {UniverseLink} from "@/components/universe/UniverseLink";
import {signOut} from "@/app/(auth)/auth/actions";

export const metadata=privateMetadata;
export const dynamic="force-dynamic";
const links=[["/dashboard","My Star"],["/advocate","Digital Advocate"],["/resources","Resources"],["/actions","Actions"],["/calendar","Calendar"],["/settings","Settings"],["/moderation","Moderation"]] as const;

export default async function PrivateBoundary({children}:{children:ReactNode}){
  const next=workspaceDestination((await headers()).get("x-star-next"));
  const client=await createClient();
  if(!client)redirect(authPath(next));
  const {data:{user},error}=await client.auth.getUser();
  if(error||!user||user.is_anonymous)redirect(authPath(next));
  const identity=await currentIdentity(client,user);
  if(identity.status!=="ready")redirect(authPath(next,"consent",identity.status==="error"?"setup":undefined));
  return <div className="workspace-shell">
    <a className="skip" href="#main">Skip to content</a>
    <header className="workspace-header wrap">
      <UniverseLink className="auth-brand" href="/"><span aria-hidden="true">✦</span> The Star Project</UniverseLink>
      <div className="workspace-identity"><span>Signed in privately</span><strong>{identity.profile.preferred_name||user.email||"Verified account"}</strong></div>
      <form action={signOut}><button className="btn secondary" type="submit">Sign out</button></form>
    </header>
    <nav aria-label="Private workspaces" className="workspace-nav wrap">{links.map(([href,label])=><UniverseLink key={href} href={href}>{label}</UniverseLink>)}</nav>
    {children}
  </div>;
}
