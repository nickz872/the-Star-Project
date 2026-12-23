const base = "https://star.invalid";
export const privateWorkspaces = ["/dashboard","/advocate","/resources","/actions","/calendar","/settings","/moderation"] as const;
export function sanitizeRedirectPath(input:unknown, fallback="/dashboard"):string {
  if (typeof input !== "string" || input.length>2048 || !input.startsWith("/") || input.startsWith("//")) return fallback;
  // Validate every percent-decoding layer, including encoded backslashes, double slashes and controls.
  let check=input;
  for(let i=0;i<8;i++){
    if(!check.startsWith("/") || check.startsWith("//") || /[\\\u0000-\u0020\u007f]/.test(check)) return fallback;
    try{
      const next=decodeURIComponent(check);
      if(next===check)break;
      if(i===7)return fallback;
      check=next;
    }catch{return fallback;}
  }
  try{
    const parsed=new URL(input,base);
    if(parsed.origin!==base || parsed.pathname.startsWith("//")) return fallback;
    return parsed.pathname+parsed.search+parsed.hash;
  }catch{return fallback;}
}
export function workspaceDestination(input:unknown):string{
  const path=sanitizeRedirectPath(input);
  const pathname=path.split(/[?#]/,1)[0];
  return privateWorkspaces.some(item=>item===pathname) ? path : "/dashboard";
}
export function authPath(next:unknown, mode?: "consent"|"signin", error?:string):string{
  const params=new URLSearchParams({next:workspaceDestination(next)});
  if(mode)params.set("mode",mode);
  if(error)params.set("error",error);
  return "/auth?"+params.toString();
}
