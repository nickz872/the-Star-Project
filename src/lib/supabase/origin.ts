import "server-only";
export function authOrigin(){
  // Trusted deployment configuration, never an unvalidated request Host header.
  const raw=process.env.APP_ORIGIN || (process.env.VERCEL_ENV==="production"?"https://starproject.webhubapps.com":process.env.VERCEL_URL?"https://"+process.env.VERCEL_URL:"http://localhost:3000");
  const url=new URL(raw);
  if(url.username||url.password||url.pathname!=="/"||url.search||url.hash||!(url.protocol==="https:"||url.protocol==="http:"&&["localhost","127.0.0.1"].includes(url.hostname)))throw new Error("Invalid APP_ORIGIN");
  return url.origin;
}
