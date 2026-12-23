import {type NextRequest} from "next/server";
import {createClient} from "@/lib/supabase/server";
import {authPath,workspaceDestination} from "@/lib/supabase/redirect";
import {ensureIdentity} from "@/lib/supabase/identity";

function go(location:string){
  return new Response(null,{status:303,headers:{Location:location,"Cache-Control":"private, no-store","X-Robots-Tag":"noindex, nofollow","Referrer-Policy":"no-referrer"}});
}
export async function GET(request:NextRequest){
  const query=request.nextUrl.searchParams;
  const next=workspaceDestination(query.get("next"));
  const code=query.get("code");
  const client=await createClient();
  if(!client||!code||query.has("error"))return go(authPath(next,"signin","callback"));
  try {
    const {error}=await client.auth.exchangeCodeForSession(code);
    if(error)return go(authPath(next,"signin","callback"));
    const {data:{user},error:verifyError}=await client.auth.getUser();
    if(verifyError||!user||user.is_anonymous)return go(authPath(next,"signin","callback"));
    if(query.get("type")==="recovery")return go("/auth?"+new URLSearchParams({mode:"update",next}).toString());
    const identity=await ensureIdentity(client,user);
    if(identity.status==="ready")return go(next);
    return go(authPath(next,"consent",identity.status==="error"?"setup":undefined));
  } catch {return go(authPath(next,"signin","callback"));}
}
