import "server-only";
import type {SupabaseClient,User} from "@supabase/supabase-js";
import type {Database} from "./database";
import {isFocus,POLICY_VERSION,type ConsentInput} from "./validation";
export async function currentIdentity(client:SupabaseClient<Database>,user:User){
  const [profile,consent,community]=await Promise.all([
    client.from("private_profiles").select("preferred_name,experience_focus").eq("user_id",user.id).maybeSingle(),
    client.from("consent_records").select("id").eq("user_id",user.id).eq("policy_version",POLICY_VERSION).eq("acknowledged_non_emergency",true).eq("acknowledged_privacy_separation",true).maybeSingle(),
    client.from("community_profiles").select("user_id").eq("user_id",user.id).maybeSingle()
  ]);
  if(profile.error||consent.error||community.error)return {status:"error" as const};
  return profile.data&&consent.data&&community.data?{status:"ready" as const,profile:profile.data}:{status:"missing" as const};
}
export async function provisionIdentity(client:SupabaseClient<Database>,consent:ConsentInput){
  const {error}=await client.rpc("initialize_star_identity",{
    p_focus:consent.focus,p_policy_version:POLICY_VERSION,p_non_emergency:consent.nonEmergency,p_privacy_separation:consent.privacySeparation
  });
  return !error;
}
// Metadata is only the user's own signup attestation. It is never used as an authorization claim.
export async function ensureIdentity(client:SupabaseClient<Database>,user:User){
  const current=await currentIdentity(client,user);
  if(current.status!=="missing")return current;
  const m=user.user_metadata?.star_consent;
  if(!m||m.policy!==POLICY_VERSION||!isFocus(m.focus)||m.nonEmergency!==true||m.privacySeparation!==true)return current;
  if(!await provisionIdentity(client,{focus:m.focus,policy:POLICY_VERSION,nonEmergency:true,privacySeparation:true}))return {status:"error" as const};
  return currentIdentity(client,user);
}
