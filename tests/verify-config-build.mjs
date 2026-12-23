import {spawnSync} from "node:child_process";
// Build-only dummy configuration. Dynamic auth routes must never contact this non-existent project during compilation.
const env={...process.env,NEXT_PUBLIC_SUPABASE_URL:"https://star-config-fixture.invalid",NEXT_PUBLIC_SUPABASE_ANON_KEY:"sb_publishable_build_fixture"};
for(const command of ["typecheck","lint","build"]){
  const result=spawnSync("npm",["run",command],{stdio:"inherit",env,shell:process.platform==="win32"});
  if(result.status!==0)process.exit(result.status??1);
}
console.log("PASS: configured build fixture (no live Supabase access)");
