import assert from "node:assert/strict";
import fs from "node:fs";
const read=path=>fs.readFileSync(path,"utf8");
const original=read("js/shader.js"), port=read("src/components/universe/shader.ts");
assert.equal(port,original,"Original GLSL must remain verbatim");
const landing=read("src/app/(public)/page.tsx");
for (const name of ["Hero","MissionBand","Mission","Advocacy","Journey","FeedSection","Hai","Principles","Business","Impact","FAQ","Join"]){
 assert(landing.includes("<"+name+"/>"),name+" section missing");
}
const tokens=read("src/styles/tokens.css");
for(const token of ["#03040C","#151036","#F7F8FF","#4EE9FF","#629AFF","#AA80FF","#F28BFA","font-display: swap"])assert(tokens.includes(token));
const seo=read("src/lib/seo/index.ts");
assert(seo.includes('publicPaths=["/","/founder","/about","/star-feed"]'));
assert(seo.includes("index:false,follow:false"));
assert(read("src/app/(auth)/layout.tsx").includes("privateMetadata"));
assert(read("src/app/(private)/layout.tsx").includes("privateMetadata"));
const feed=read("src/components/landing/StarFeedPreview.tsx");
assert(!feed.includes("UniverseLink")&&!feed.includes("useUniverseTransition"));
assert(!read("src/components/landing/FAQ.tsx").includes("UniverseLink"));
assert(read("src/components/universe/universe.ts").includes("if(t>=.53)commitOnce()"));
assert(read("src/components/universe/universe.ts").includes("timer=setTimeout(commitOnce,750)"));
console.log("PASS: 12 sections, original shader, brand tokens, index boundaries, midpoint/fallback timing, minor-control isolation");
