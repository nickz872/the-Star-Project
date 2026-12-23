import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {pathToFileURL} from "node:url";
const dir=fs.mkdtempSync(path.join(os.tmpdir(),"star-m0-"));
try{
 fs.copyFileSync("src/components/universe/shader.ts",path.join(dir,"shader.ts"));
 fs.writeFileSync(path.join(dir,"universe.ts"),fs.readFileSync("src/components/universe/universe.ts","utf8").replace('from "./shader"','from "./shader.ts"'));
 const reduced={matches:false,addEventListener(){},removeEventListener(){}};
 globalThis.window={matchMedia:()=>reduced};
 globalThis.innerWidth=1200;globalThis.innerHeight=800;globalThis.devicePixelRatio=2;
 const classes=new Set();
 globalThis.document={body:{classList:{add:x=>classes.add(x),remove:x=>classes.delete(x)}}};
 const {createUniverse}=await import(pathToFileURL(path.join(dir,"universe.ts")));
 let used=0,commits=0;
 const fallback={hidden:true,animate(){used++;return{finished:Promise.resolve(),cancel(){}};}};
 const noGL={hidden:true,getContext:()=>null,addEventListener(){},removeEventListener(){}};
 const simple=createUniverse(noGL,fallback);
 await simple.play({commit(){commits++;}});
 assert.equal(used,1);assert.equal(commits,1);assert.equal(fallback.hidden,true);assert.equal(classes.size,0);
 reduced.matches=true;await simple.play({commit(){commits++;}});
 assert.equal(used,1);assert.equal(commits,2);
 reduced.matches=false;simple.dispose();
 // Mock the browser's graphics API to verify adapter control flow, not GLSL compilation or visual rendering.
 let draws=0,progress=[],frame=0; const start=performance.now();
 globalThis.requestAnimationFrame=fn=>setImmediate(()=>fn(start+(++frame)*1000));
 globalThis.cancelAnimationFrame=clearImmediate;
 const methods={
   isContextLost:()=>false,createShader:()=>({}),getShaderParameter:()=>true,
   createProgram:()=>({}),getProgramParameter:()=>true,createBuffer:()=>({}),createTexture:()=>({}),
   getAttribLocation:()=>0,getUniformLocation:(_,name)=>name,
   uniform1f:(location,value)=>{if(location==="uP")progress.push(value);},drawArrays:()=>{draws++}
 };
 const mock=new Proxy(methods,{get:(obj,key)=>obj[key]??(typeof key==="string"&&key===key.toUpperCase()?1:()=>{})});
 const canvas={hidden:true,style:{opacity:"0"},clientWidth:1200,clientHeight:800,getContext:()=>mock,addEventListener(){},removeEventListener(){}};
 const animated=createUniverse(canvas,fallback);
 let commitCount=0,commitAfterFrames=0;
 await animated.play({commit(){commitCount++;commitAfterFrames=draws;}});
 assert.equal(commitCount,1);assert(draws>=3);assert(commitAfterFrames>0&&commitAfterFrames<draws);assert.equal(canvas.hidden,true);assert.equal(classes.size,0);assert.equal(canvas.width,1400);
 animated.dispose();
 console.log("PASS: mocked WebGL midpoint and raster cap; fallback, reduced-motion bypass, exactly-once commit and cleanup");
}finally{fs.rmSync(dir,{recursive:true,force:true});}
