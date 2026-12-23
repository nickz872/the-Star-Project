"use client";
import {useState} from "react";
const examplePosts=[
  {category:"advocacy",avatar:"⌂",style:"",label:"Digital advocacy",kind:"Example milestone",title:"A next step toward a stable home.",description:"Celebrating a completed housing application and the people who helped make it possible."},
  {category:"community",avatar:"♥",style:"teal",label:"Community achievement",kind:"Example contribution",title:"Neighbors helping neighbors.",description:"A moment of recognition for a volunteer team connecting people to local resources."},
  {category:"HAI",avatar:"W",style:"purple",label:"Human & AI collaboration",kind:"Example collaboration",title:"Turning a complex process into a clear plan.",description:"Recognizing respectful human direction, AI assistance and thoughtful engineering."},
] as const;
const categories=[["all","All"],["advocacy","Advocacy"],["community","Community"],["HAI","HAI"]] as const;
type Category=(typeof categories)[number][0];
export function StarFeedPreview(){
  const [filter,setFilter]=useState<Category>("all");
  const [appreciated,setAppreciated]=useState<string[]>([]);
  const [message,setMessage]=useState("");
  const posts=examplePosts.filter(post=>filter==="all"||post.category===filter);
  return <div className="feed-panel">
    <div className="feed-heading"><strong>✦ Star Feed</strong><span className="sample">Preview</span></div>
    <div className="filters" role="group" aria-label="Filter example posts">
      {categories.map(([key,label])=><button key={key} type="button" className="filter" aria-pressed={key===filter} onClick={()=>{setFilter(key);const count=examplePosts.filter(p=>key==="all"||p.category===key).length;setMessage(count+" example "+(count===1?"post":"posts")+" shown.");}}>{label}</button>)}
    </div>
    {posts.map(post=>{
      const liked=appreciated.includes(post.category);
      return <article className="feed-card" key={post.category} data-category={post.category}>
        <div className="feed-meta"><span className={"feed-avatar "+post.style} aria-hidden="true">{post.avatar}</span><div><strong>{post.label}</strong><span>{post.kind}</span></div></div>
        <h3>{post.title}</h3><p>{post.description}</p>
        <button type="button" className="appreciate" aria-pressed={liked} onClick={()=>{setAppreciated(old=>liked?old.filter(x=>x!==post.category):[...old,post.category]);setMessage(liked?"Preview appreciation removed.":"Appreciation marked in this preview.");}}>{liked?"✦ Appreciated":"✦ Appreciate"}</button>
      </article>;
    })}
    <div id="feed-status" className="status" aria-live="polite">{message}</div>
  </div>;
}
