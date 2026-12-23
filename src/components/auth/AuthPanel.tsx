"use client";
import {useActionState,useEffect,useRef,useState} from "react";
import {useRouter} from "next/navigation";
import {submitAuth} from "@/app/(auth)/auth/actions";
import {useUniverseTransition} from "@/components/universe/UniverseTransitionProvider";
import {UniverseLink} from "@/components/universe/UniverseLink";
import type {AuthMode,AuthState} from "@/lib/supabase/validation";

const choices=[
  {value:"advocacy",label:"Help with a personal goal"},
  {value:"community",label:"Participate in the community"},
  {value:"both",label:"Both"}
];
const headings:Record<AuthMode,string>={signin:"Welcome back",signup:"Create your account",reset:"Reset your password",update:"Choose a new password",consent:"Your privacy, your choice"};
const initial:AuthState={kind:"idle",message:""};

function ConsentFields(){
  return <fieldset className="auth-consent">
    <legend>Your experience</legend>
    <div className="auth-options">{choices.map(choice=><label key={choice.value}><input type="radio" name="focus" value={choice.value} required/> {choice.label}</label>)}</div>
    <p>Private Digital Advocate data stays private by default and is never automatically copied to the public Star Feed. Your community profile starts private.</p>
    <label className="auth-check"><input type="checkbox" name="privacySeparation" value="yes" required/> <span>I understand and acknowledge the separation of private advocacy and public community data.</span></label>
    <p>The Star Project provides administrative assistance, not emergency services or a substitute for licensed medical, legal, clinical, or social-work professionals. In an emergency, contact local emergency services.</p>
    <label className="auth-check"><input type="checkbox" name="nonEmergency" value="yes" required/> <span>I understand these service limitations.</span></label>
  </fieldset>;
}
function Form({mode,next}:{mode:AuthMode;next:string}){
  const [state,action,pending]=useActionState(submitAuth.bind(null,mode,next),initial);
  const navigate=useUniverseTransition();
  const router=useRouter();
  const sent=useRef("");
  useEffect(()=>{
    const href=state.destination;
    if(!href||sent.current===href)return;
    sent.current=href;
    if(href.startsWith("/auth?"))router.push(href);
    else if(navigate)navigate(href);
    else router.push(href);
  },[state.destination,navigate,router]);
  const isPassword=mode==="signin"||mode==="signup"||mode==="update";
  return <form className="auth-form" action={action}>
    {["signin","signup","reset"].includes(mode)&&<label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} autoCapitalize="none" spellCheck={false}/></label>}
    {isPassword&&<label>{mode==="update"?"New password":"Password"}<input name="password" type="password" autoComplete={mode==="signin"?"current-password":"new-password"} minLength={mode==="signin"?1:12} maxLength={128} required aria-describedby={mode!=="signin"?"password-help":undefined}/></label>}
    {isPassword&&mode!=="signin"&&<small id="password-help">At least 12 characters. Use a unique password.</small>}
    {mode==="update"&&<label>Confirm new password<input type="password" name="confirmPassword" autoComplete="new-password" required minLength={12} maxLength={128}/></label>}
    {(mode==="signup"||mode==="consent")&&<ConsentFields/>}
    <button className="btn primary auth-submit" type="submit" disabled={pending||!!state.destination}>{pending?"Please wait…":mode==="signin"?"Sign in":mode==="signup"?"Create account":mode==="reset"?"Send recovery link":mode==="update"?"Save new password":"Save consent and continue"}</button>
    <div aria-live="polite" role="status" className={state.kind==="error"?"auth-message error":"auth-message"}>{state.message}</div>
    {state.destination&&<UniverseLink className="btn secondary" href={state.destination}>Continue</UniverseLink>}
  </form>;
}
export function AuthPanel({initialMode,next,notice,canSwitch}:{initialMode:AuthMode;next:string;notice:string;canSwitch:boolean}){
  const [mode,setMode]=useState(initialMode);
  return <section aria-labelledby="auth-title" className="auth-card">
    <h1 id="auth-title">{headings[mode]}</h1>
    {notice&&<p className="auth-message" role="status">{notice}</p>}
    {canSwitch&&<div className="auth-tabs" aria-label="Account options">
      {(["signin","signup","reset"] as const).map(m=><button key={m} type="button" aria-pressed={mode===m} onClick={()=>setMode(m)}>{m==="signin"?"Sign in":m==="signup"?"Create account":"Reset password"}</button>)}
    </div>}
    <Form key={mode} mode={mode} next={next}/>
  </section>;
}
