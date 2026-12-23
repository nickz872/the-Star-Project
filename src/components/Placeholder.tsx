import {UniverseLink} from "@/components/universe/UniverseLink";
export function Placeholder({name}:{name:string}){
  return <main id="main" className="content-page"><div className="wrap"><p className="eyebrow">Milestone 0 · Foundation only</p><h1>{name}</h1><p className="preview-note">This is a nonfunctional route boundary. Accounts, case data, communications, and other private functionality have not been implemented. No personal information can be entered here.</p><UniverseLink className="btn secondary" href="/">Return to The Star Project</UniverseLink></div></main>;
}
