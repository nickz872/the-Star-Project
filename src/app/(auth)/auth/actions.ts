"use server";
import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import {authOrigin} from "@/lib/supabase/origin";
import {authPath,workspaceDestination} from "@/lib/supabase/redirect";
import {ensureIdentity,provisionIdentity} from "@/lib/supabase/identity";
import {consentInput,emailInput,passwordInput,type AuthState,type AuthMode} from "@/lib/supabase/validation";

const failure=(message:string):AuthState=>({kind:"error",message});
const success=(message:string,destination?:string):AuthState=>({kind:"success",message,destination});

export async function submitAuth(mode:AuthMode,next:string,_previous:AuthState,form:FormData):Promise<AuthState>{
  const destination=workspaceDestination(next);
  const client=await createClient();
  if(!client)return failure("Account access is not configured yet. No information has been sent.");
  try {
    if(mode==="consent"||mode==="update"){
      const {data:{user},error}=await client.auth.getUser();
      if(error||!user||user.is_anonymous)return failure("Please sign in or reopen your password recovery link.");
      if(mode==="consent"){
        const consent=consentInput(form);
        if(!consent)return failure("Choose your experience and confirm both privacy and service disclosures.");
        if(!await provisionIdentity(client,consent))return failure("We could not save your consent. Your private workspace remains locked. Please try again.");
        return success("Consent saved.",destination);
      }
      const password=passwordInput(form,true);
      if(!password||form.get("confirmPassword")!==password)return failure("Use at least 12 characters and enter matching passwords.");
      const {error:updateError}=await client.auth.updateUser({password});
      if(updateError)return failure("Your password could not be changed. Open a new recovery link or try again.");
      const identity=await ensureIdentity(client,user);
      return success("Password updated.",identity.status==="ready"?destination:authPath(destination,"consent",identity.status==="error"?"setup":undefined));
    }
    const email=emailInput(form);
    if(!email)return failure("Enter a valid email address.");
    if(mode==="reset"){
      const callback=new URL("/auth/callback",authOrigin());
      callback.searchParams.set("type","recovery");
      callback.searchParams.set("next",destination);
      const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:callback.toString()});
      if(error)return failure("We could not process the recovery request. Wait a moment and try again.");
      return success("If this email has an account, a recovery link will be sent. Open it in this browser.");
    }
    if(mode!=="signin"&&mode!=="signup")return failure("Unsupported account action.");
    const password=passwordInput(form,mode==="signup");
    if(!password)return failure(mode==="signup"?"Choose a password with 12–128 characters.":"Enter your password.");
    if(mode==="signup"){
      const consent=consentInput(form);
      if(!consent)return failure("Choose your experience and confirm both privacy and service disclosures.");
      const callback=new URL("/auth/callback",authOrigin());
      callback.searchParams.set("next",destination);
      const {data,error}=await client.auth.signUp({
        email,password,options:{emailRedirectTo:callback.toString(),data:{star_consent:consent}}
      });
      if(error)return failure("Account creation could not be completed. Check your details or try signing in.");
      if(!data.session)return success("If registration is available for this address, a confirmation email will be sent. Open it in this browser.");
    } else {
      const {error}=await client.auth.signInWithPassword({email,password});
      if(error)return failure("Sign-in failed. Check your email and password, or confirm your email first.");
    }
    const {data:{user},error}=await client.auth.getUser();
    if(error||!user||user.is_anonymous)return failure("We could not verify your account. Please sign in again.");
    const identity=await ensureIdentity(client,user);
    if(identity.status==="error")return success("Signed in, but account setup could not be verified.",authPath(destination,"consent","setup"));
    if(identity.status==="missing")return success("Signed in. Review the privacy disclosures to continue.",authPath(destination,"consent"));
    return success("Signed in.",destination);
  } catch {
    return failure("The account service is temporarily unavailable. Please try again.");
  }
}

export async function signOut():Promise<void>{
  const client=await createClient();
  if(!client)redirect("/auth");
  const {error}=await client.auth.signOut({scope:"local"});
  if(error)redirect("/auth?error=signout");
  redirect("/");
}
