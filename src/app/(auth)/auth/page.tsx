import {createClient} from "@/lib/supabase/server";
import {getSupabaseConfig} from "@/lib/supabase";
import {workspaceDestination} from "@/lib/supabase/redirect";
import {AuthPanel} from "@/components/auth/AuthPanel";
import {UniverseLink} from "@/components/universe/UniverseLink";
import type {AuthMode} from "@/lib/supabase/validation";
import {signOut} from "./actions";

export const dynamic="force-dynamic";
type Params={next?:string;mode?:string;error?:string};
export default async function Auth({searchParams}:{searchParams:Promise<Params>}){
  const params=await searchParams;
  const next=workspaceDestination(params.next);
  const configured=!!getSupabaseConfig();
  const client=configured?await createClient():null;
  const result=client?await client.auth.getUser():null;
  const signedIn=!!result?.data.user&&!result.error&&!result.data.user.is_anonymous;
  const requested=params.mode;
  const mode:AuthMode=signedIn?(requested==="update"?"update":"consent"):(requested==="signup"?"signup":requested==="reset"?"reset":"signin");
  const notice=params.error==="callback"?"This confirmation or recovery link could not be verified. Request a fresh link in the same browser."
    :params.error==="setup"?"Account setup could not be verified. Save your consent again to retry. Your workspace remains protected."
    :params.error==="signout"?"Sign-out could not be confirmed. Please retry."
    :requested==="update"&&!signedIn?"Open a valid password recovery link before choosing a new password.":"";
  return <main id="main" className="auth-page">
    <UniverseLink href="/" className="auth-brand"><span aria-hidden="true">✦</span> The Star Project</UniverseLink>
    {!configured?<section className="auth-card"><h1>Account access</h1><p className="preview-note" role="status">Account access is not configured yet. Sign-in and private workspaces are unavailable. No personal information is collected here.</p><UniverseLink className="btn secondary" href="/">Return to The Star Project</UniverseLink></section>
    :<><AuthPanel key={(requested??"default")+next} initialMode={mode} next={next} notice={notice} canSwitch={!signedIn}/>
      {signedIn&&<form action={signOut}><button className="btn secondary" type="submit">Sign out</button></form>}</>}
    <UniverseLink className="auth-return" href="/">Back to the public site</UniverseLink>
  </main>;
}
