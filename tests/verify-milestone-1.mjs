import assert from "node:assert/strict";
import {readFileSync,readdirSync} from "node:fs";
import {sanitizeRedirectPath,workspaceDestination,authPath,privateWorkspaces} from "../src/lib/supabase/redirect.ts";
import {consentInput,emailInput,passwordInput} from "../src/lib/supabase/validation.ts";
import {getSupabaseConfig} from "../src/lib/supabase/index.ts";
const read=path=>readFileSync(path,"utf8");
const sql=read("supabase/migrations/20261223000100_star_identity.sql").toLowerCase();
for(const table of ["private_profiles","consent_records","community_profiles"]){
  assert.match(sql,new RegExp("alter table public\\."+table+" enable row level security"));
  assert.match(sql,new RegExp("create table if not exists public\\."+table+"[\\s\\S]*?references auth.users\\(id\\) on delete cascade"));
  for(const action of table==="consent_records"?["select","insert"]:["select","insert","update"]){
    const policy=sql.match(new RegExp("create policy [a-z_]+ on public\\."+table+" for "+action+" to authenticated[\\s\\S]*?;"))?.[0];
    assert(policy,table+" "+action);
    assert(policy.includes("auth.uid() = user_id"));
    if(action==="update")assert(policy.includes("using (")&&policy.includes("with check ("));
  }
}
assert(!/create policy [^;]+ on public\.consent_records for (update|delete|all)\b/.test(sql));
assert.match(sql,/create policy community_public_select on public\.community_profiles for select to anon, authenticated\s+using \(is_public = true\)/);
assert(sql.includes("security invoker")&&!sql.includes("security definer"));
assert(sql.includes("unique (user_id, policy_version)")&&sql.includes("is_public boolean not null default false"));
for(const route of privateWorkspaces) {
  assert.equal(sanitizeRedirectPath(route),route);
  assert.equal(workspaceDestination(route+"?tab=active"),route+"?tab=active");
  assert.equal(new URL(authPath(route),"https://star.invalid").searchParams.get("next"),route);
}
for(const vector of ["https://evil.example","http://evil.example","javascript:alert(1)","//evil.example","/\\evil.example","/%5cevil.example","/%2fevil.example","/%252f%252fevil.example","/a/..//evil.example","/\n/evil.example","/\t/evil.example","/%00/evil.example","/a/%0d%0aLocation:evil","/a/%255c",null,["/dashboard"]]){
  assert.equal(sanitizeRedirectPath(vector),"/dashboard",String(vector));
}
assert.equal(sanitizeRedirectPath("/founder"),"/founder");
assert.equal(workspaceDestination("/auth/callback"),"/dashboard");
assert.equal(workspaceDestination("/api/private"),"/dashboard");
const form=new FormData();
form.set("email","nick@example.invalid");
form.set("password","secure-test-password");
form.set("focus","both");form.set("nonEmergency","yes");
assert.equal(consentInput(form),null);
form.set("privacySeparation","yes");
assert.equal(consentInput(form).focus,"both");
form.set("focus","admin");assert.equal(consentInput(form),null);
assert.equal(emailInput(form),"nick@example.invalid");form.set("email","invalid");assert.equal(emailInput(form),null);
assert.equal(passwordInput(form,true),"secure-test-password");form.set("password","short");assert.equal(passwordInput(form,true),null);
const files=readdirSync("src",{recursive:true,withFileTypes:true}).filter(d=>d.isFile()&&/\.(tsx?|css)$/.test(d.name)).map(d=>d.parentPath+"/"+d.name);
for(const file of files){assert(!read(file).includes("SUPABASE_SERVICE_ROLE_KEY"),file+" contains privileged key reference");}
assert(!/NEXT_PUBLIC_.*SERVICE_ROLE_KEY/.test(read(".env.example")));
const env={...process.env};
delete process.env.NEXT_PUBLIC_SUPABASE_URL;delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
assert.equal(getSupabaseConfig(),null);
process.env.NEXT_PUBLIC_SUPABASE_URL="https://fake.supabase.co";
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY="sb_secret_test";assert.equal(getSupabaseConfig(),null);
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY="sb_publishable_fixture";assert.equal(getSupabaseConfig().url,"https://fake.supabase.co");
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY="header."+btoa(JSON.stringify({role:"service_role"}))+".signature";assert.equal(getSupabaseConfig(),null);
for(const key of ["NEXT_PUBLIC_SUPABASE_URL","NEXT_PUBLIC_SUPABASE_ANON_KEY"]){if(env[key]===undefined)delete process.env[key];else process.env[key]=env[key];}
for(const group of ["(private)","(auth)"])assert(read("src/app/"+group+"/layout.tsx").includes("privateMetadata"));
assert(read("src/app/(private)/layout.tsx").includes("auth.getUser()"));
assert(read("src/proxy.ts").includes("auth.getUser()"));
assert(read("src/app/(auth)/auth/callback/route.ts").includes("exchangeCodeForSession"));
assert(read("src/app/robots.ts").includes("privatePaths")&&read("src/app/sitemap.ts").includes("publicPaths"));
assert(read("src/lib/seo/index.ts").includes('publicPaths=["/","/founder","/about","/star-feed"]'));
console.log("PASS: M1 SQL policy structure, redirect attacks, consent/password/email validation, credential boundary, route guards and SEO");
