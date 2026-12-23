import {readFileSync,existsSync} from "node:fs";
import {gzipSync} from "node:zlib";
import {createHash} from "node:crypto";
import {spawnSync} from "node:child_process";
if(!existsSync("package-lock.json")){
  const r=spawnSync("npm",["install","--package-lock-only","--ignore-scripts"],{stdio:"inherit"});
  if(r.status!==0)process.exit(r.status??1);
}
const lock=readFileSync("package-lock.json","utf8");
const data=JSON.parse(lock);
for(const p of Object.values(data.packages)){
  if(p.resolved){const url=new URL(p.resolved);if(url.origin!=="https://registry.npmjs.org"||url.username||url.password||url.search||url.hash)throw Error("Non-public package resolution; no lock export");}
}
const compressed=gzipSync(lock).toString("base64");
const chunks=compressed.match(/.{1,900}/g);
console.log("STAR_LOCK_HASH:"+createHash("sha256").update(lock).digest("hex")+":"+chunks.length);
chunks.forEach((part,i)=>console.log("STAR_LOCK_PART:"+i+":"+part));
