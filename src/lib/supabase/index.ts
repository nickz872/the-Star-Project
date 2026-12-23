// Safe to import in either runtime. Only public credentials are accepted.
export type PublicSupabaseConfig = Readonly<{url:string;publishableKey:string}>;
export function getSupabaseConfig(): PublicSupabaseConfig | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !publishableKey || publishableKey.startsWith("sb_secret_")) return null;
  // Reject legacy privileged JWTs and malformed keys before initializing the SDK.
  if (!publishableKey.startsWith("sb_publishable_")) {
    try {
      const payload = JSON.parse(atob(publishableKey.split(".")[1].replace(/-/g,"+").replace(/_/g,"/")));
      if (payload.role !== "anon") return null;
    } catch { return null; }
  }
  try {
    const parsed = new URL(url);
    if (parsed.username || parsed.password || parsed.search || parsed.hash || parsed.pathname !== "/") return null;
    if (parsed.protocol !== "https:" && !(parsed.protocol === "http:" && ["localhost","127.0.0.1"].includes(parsed.hostname))) return null;
    return {url:parsed.origin,publishableKey};
  } catch { return null; }
}
export type { Database } from "./database";
