"use client";
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { createUniverse, type Origin } from "./universe";

type Navigate = (href: string, origin?: Origin) => void;
const UniverseContext=createContext<Navigate|null>(null);
export function useUniverseTransition(){return useContext(UniverseContext);}
export function UniverseTransitionProvider({children}:{children:ReactNode}){
  const canvas=useRef<HTMLCanvasElement>(null);
  const fallback=useRef<HTMLDivElement>(null);
  const controller=useRef<ReturnType<typeof createUniverse>|null>(null);
  const active=useRef<AbortController|null>(null);
  const router=useRouter();
  useEffect(()=>{
    if(!canvas.current||!fallback.current)return;
    const instance=createUniverse(canvas.current,fallback.current);
    controller.current=instance;
    const onHistory=()=>{active.current?.abort();};
    window.addEventListener("popstate",onHistory);
    return ()=>{
      active.current?.abort();instance.dispose();controller.current=null;
      window.removeEventListener("popstate",onHistory);
    };
  },[]);
  const navigate=useCallback<Navigate>((href,origin)=>{
    const url=new URL(href,window.location.href);
    if(url.origin!==window.location.origin){window.location.assign(url);return;}
    if(active.current)return;
    const commit=()=>{
      if(url.pathname===location.pathname&&url.search===location.search){
        if(location.hash!==url.hash)history.pushState(null,"",url.pathname+url.search+url.hash);
        const target=url.hash?document.getElementById(decodeURIComponent(url.hash.slice(1))):document.getElementById("main");
        if(target){
          target.scrollIntoView({block:"start",behavior:"instant"});
          target.setAttribute("tabindex","-1");
          target.focus({preventScroll:true});
        }else window.scrollTo({top:0,behavior:"instant"});
      }else router.push(url.pathname+url.search+url.hash,{scroll:true});
    };
    if(!controller.current){commit();return;}
    const abort=new AbortController();active.current=abort;
    document.getElementById("main")?.setAttribute("aria-busy","true");
    void controller.current.play({origin,reverse:url.pathname==="/"&&(!url.hash||url.hash==="#home"),commit,signal:abort.signal})
      .catch(()=>{if(!abort.signal.aborted)commit();})
      .finally(()=>{if(active.current===abort)active.current=null;document.getElementById("main")?.removeAttribute("aria-busy");});
  },[router]);
  return <UniverseContext.Provider value={navigate}>
    {children}
    <canvas ref={canvas} id="universe-transition" aria-hidden="true" hidden />
    <div ref={fallback} id="universe-fallback" aria-hidden="true" hidden><span className="fallback-star">✦</span></div>
  </UniverseContext.Provider>;
}
