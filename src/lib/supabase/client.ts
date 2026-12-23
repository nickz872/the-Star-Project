"use client";
import {createBrowserClient} from "@supabase/ssr";
import {getSupabaseConfig} from "./index";
import type {Database} from "./database";
export function createClient() {
  const config = getSupabaseConfig();
  return config ? createBrowserClient<Database>(config.url,config.publishableKey) : null;
}
