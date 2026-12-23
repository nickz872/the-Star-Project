import {UniverseLink} from "@/components/universe/UniverseLink";
export function Placeholder({name}:{name:string}){
  return <main id="main" className="content-page"><div className="wrap"><p className="eyebrow">Private workspace</p><h1>{name}</h1><p className="preview-note">Your account and privacy boundary are active. This workspace is a shell; its features will become available in a later verified milestone. No case information, communications, or public posts can be entered here.</p><UniverseLink className="btn secondary" href="/">Return to The Star Project</UniverseLink></div></main>;
}
