import {PGlite} from "@electric-sql/pglite";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const db=new PGlite();
const sql=readFileSync("supabase/migrations/20261223000100_star_identity.sql","utf8");
const A="00000000-0000-4000-8000-000000000001", B="00000000-0000-4000-8000-000000000002";
try {
  // Disposable PostgreSQL; minimal Supabase auth schema/role fixture (no external accounts).
  await db.exec(`create role anon; create role authenticated; create schema auth;
    create table auth.users(id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub', true),'')::uuid$$;
    create function auth.jwt() returns jsonb language sql stable as $$select coalesce(nullif(current_setting('request.jwt.claims', true),''),'{}')::jsonb$$;
    grant usage on schema auth to anon, authenticated;
    insert into auth.users values ('${A}'),('${B}');`);
  await db.exec(sql);await db.exec(sql); // idempotence
  const role=async(name,id="",claims="{}")=>{await db.exec("reset role; set role "+name);await db.query("select set_config('request.jwt.claim.sub',$1,false),set_config('request.jwt.claims',$2,false)",[id,claims]);};
  const count=async(table)=>Number((await db.query("select count(*) as n from public."+table)).rows[0].n);
  const provision=()=>db.query("select public.initialize_star_identity('both','star-privacy-v1',true,true)");
  await role("authenticated",A);
  await assert.rejects(db.query("select public.initialize_star_identity('both','star-privacy-v1',true,false)"));
  await provision();await provision();
  assert.equal(await count("private_profiles"),1);assert.equal(await count("consent_records"),1);assert.equal(await count("community_profiles"),1);
  await assert.rejects(db.query("update public.consent_records set policy_version='tampered'"));
  await assert.rejects(db.query("delete from public.consent_records"));
  await assert.rejects(db.query("insert into public.consent_records(user_id,policy_version,acknowledged_non_emergency,acknowledged_privacy_separation) values($1,'forged',true,true)",[B]));
  await assert.rejects(db.query("insert into public.private_profiles(user_id,experience_focus) values($1,'both')",[B]));
  await assert.rejects(db.query("insert into public.community_profiles(user_id) values($1)",[B]));
  await role("authenticated",B);await provision();
  assert.equal(await count("private_profiles"),1);assert.equal(await count("consent_records"),1);assert.equal(await count("community_profiles"),1);
  assert.equal((await db.query("select user_id from public.private_profiles")).rows[0].user_id,B);
  assert.equal((await db.query("update public.private_profiles set preferred_name='Cross-user' where user_id=$1 returning user_id",[A])).rows.length,0);
  assert.equal((await db.query("update public.community_profiles set is_public=true where user_id=$1 returning user_id",[A])).rows.length,0);
  await role("anon");await assert.rejects(db.query("select * from public.private_profiles"));await assert.rejects(db.query("select * from public.consent_records"));assert.equal(await count("community_profiles"),0);
  await assert.rejects(provision());
  await role("authenticated",A);await db.query("update public.community_profiles set is_public=true where user_id=$1",[A]);
  await role("anon");assert.equal(await count("community_profiles"),1);
  await role("authenticated",B);assert.equal(await count("community_profiles"),2);assert.equal(await count("private_profiles"),1);
  await role("authenticated",A,'{"is_anonymous":true}');assert.equal(await count("private_profiles"),0);assert.equal(await count("consent_records"),0);await assert.rejects(provision());
  await db.exec("reset role");
  const tables=(await db.query("select relname,relrowsecurity from pg_class join pg_namespace on pg_namespace.oid=relnamespace where nspname='public' and relname in ('private_profiles','consent_records','community_profiles')")).rows;
  assert.equal(tables.length,3);assert(tables.every(t=>t.relrowsecurity));
  console.log("PASS: disposable PostgreSQL migration twice; consent validation/idempotence, two users, cross-user writes denied, append-only consent, anonymous private denial, opt-in public visibility");
} finally {await db.close();}
