import "server-only";
import {createServerClient} from "@supabase/ssr";
import {cookies} from "next/headers";
import {getSupabaseConfig} from "./index";
import type {Database} from "./database";
export async function createClient() {
  const config = getSupabaseConfig();
  if (!config) return null;
  const store = await cookies();
  return createServerClient<Database>(config.url,config.publishableKey,{
    cookies:{
      getAll:()=>store.getAll(),
      setAll(values){
        try { values.forEach(({name,value,options})=>store.set(name,value,options)); }
        catch { /* Server Components cannot write cookies; proxy handles refresh. */ }
      }
    }
  });
}
