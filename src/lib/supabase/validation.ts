import type {Focus} from "./database";
export const POLICY_VERSION="star-privacy-v1";
export const isFocus=(value:unknown):value is Focus=>value==="advocacy"||value==="community"||value==="both";
export function consentInput(form:FormData){
  const focus=form.get("focus");
  if(!isFocus(focus)||form.get("nonEmergency")!=="yes"||form.get("privacySeparation")!=="yes")return null;
  return {focus,policy:POLICY_VERSION,nonEmergency:true as const,privacySeparation:true as const};
}
export function emailInput(form:FormData){
  const value=form.get("email");
  if(typeof value!=="string")return null;
  const email=value.trim();
  return email.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)?email:null;
}
export function passwordInput(form:FormData,creating:boolean){
  const value=form.get("password");
  return typeof value==="string"&&value.length>=(creating?12:1)&&value.length<=128?value:null;
}
export type ConsentInput=NonNullable<ReturnType<typeof consentInput>>;
export type AuthMode="signin"|"signup"|"reset"|"update"|"consent";
export type AuthState={kind:"idle"|"error"|"success";message:string;destination?:string};
