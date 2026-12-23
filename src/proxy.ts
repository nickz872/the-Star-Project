import {createServerClient} from "@supabase/ssr";
import {NextResponse,type NextRequest} from "next/server";
import {getSupabaseConfig} from "@/lib/supabase";
import type {Database} from "@/lib/supabase/database";
import {authPath,privateWorkspaces,workspaceDestination} from "@/lib/supabase/redirect";

export async function proxy(request:NextRequest) {
  const path=request.nextUrl.pathname;
  const isPrivate=privateWorkspaces.some(route=>path===route||path.startsWith(route+"/"));
  const destination=workspaceDestination(path+request.nextUrl.search);
  const requestHeaders=new Headers(request.headers);
  requestHeaders.set("x-star-next",destination); // overwrite untrusted incoming header
  let response=NextResponse.next({request:{headers:requestHeaders}});
  function protect(res:NextResponse){
    res.headers.set("Cache-Control","private, no-store");
    res.headers.set("X-Robots-Tag","noindex, nofollow");
    return res;
  }
  function redirectToAuth(){
    const res=new NextResponse(null,{status:307,headers:{Location:authPath(destination)}});
    response.cookies.getAll().forEach(cookie=>res.cookies.set(cookie));
    return protect(res);
  }
  const config=getSupabaseConfig();
  if(!config)return isPrivate?redirectToAuth():protect(response);
  const supabase=createServerClient<Database>(config.url,config.publishableKey,{
    cookies:{
      getAll:()=>request.cookies.getAll(),
      setAll(values){
        values.forEach(({name,value})=>request.cookies.set(name,value));
        requestHeaders.set("cookie",request.headers.get("cookie")??"");
        const previous=response.cookies.getAll();
        response=NextResponse.next({request:{headers:requestHeaders}});
        previous.forEach(cookie=>response.cookies.set(cookie));
        values.forEach(({name,value,options})=>response.cookies.set(name,value,options));
      }
    }
  });
  // Callback owns the PKCE exchange; avoid a refresh racing its new cookies.
  if(path==="/auth/callback") return protect(response);
  try {
    const {data:{user},error}=await supabase.auth.getUser();
    if(isPrivate&&(error||!user||user.is_anonymous))return redirectToAuth();
  } catch {
    if(isPrivate)return redirectToAuth();
  }
  return protect(response);
}

export const config={matcher:["/auth/:path*","/dashboard/:path*","/advocate/:path*","/resources/:path*","/actions/:path*","/calendar/:path*","/settings/:path*","/moderation/:path*"]};
