import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";

const db = new PGlite();
const root = new URL("..", import.meta.url).pathname;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log("OK  ", m); } else { fail++; console.log("FAIL", m); } };

// Imitación mínima del entorno de Supabase (roles, auth, storage)
await db.exec(`
  create role authenticated nologin;
  create role anon nologin;
  create schema auth;
  create table auth.users (id uuid primary key, email text);
  create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  create schema storage;
  create table storage.buckets (id text primary key, name text, public boolean);
  create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text, name text);
  create function storage.foldername(name text) returns text[] language sql immutable as $$ select (string_to_array(name, '/'))[1:array_length(string_to_array(name, '/'),1)-1] $$;
  alter table storage.objects enable row level security;
`);

for (const f of ["0001_init.sql", "0002_seed_function.sql"]) {
  try { await db.exec(readFileSync(`${root}/supabase/migrations/${f}`, "utf8")); ok(true, `migración ${f}`); }
  catch (e) { ok(false, `migración ${f}: ${e.message}`); process.exit(1); }
}

await db.exec(`
  grant usage on schema public, auth, storage to authenticated;
  grant all on all tables in schema public to authenticated;
  grant all on all sequences in schema public to authenticated;
  grant execute on all functions in schema public to authenticated;
  grant execute on all functions in schema auth to authenticated;
  grant all on storage.objects to authenticated;
  insert into auth.users values ('11111111-1111-1111-1111-111111111111','yo@ejemplo.com'),('22222222-2222-2222-2222-222222222222','otra@ejemplo.com');
`);

const tables = (await db.query(`select count(*)::int n from information_schema.tables where table_schema='public' and table_type='BASE TABLE'`)).rows[0].n;
ok(tables === 31, `31 tablas (hay ${tables})`);
const noRls = (await db.query(`select relname from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relkind='r' and not c.relrowsecurity`)).rows;
ok(noRls.length === 0, `RLS activa en todas las tablas ${noRls.map(r=>r.relname).join(",")}`);

async function as(uid, sql, params) {
  return db.transaction(async (tx) => {
    await tx.exec(`set local role authenticated; select set_config('request.jwt.claim.sub', '${uid}', true);`);
    return tx.query(sql, params);
  });
}
const ME = "11111111-1111-1111-1111-111111111111", OTHER = "22222222-2222-2222-2222-222222222222";

await as(ME, "select public.seed_my_baseline()");
const m = await as(ME, "select key, value_cm::float v from public.measurements order by key");
ok(m.rows.length === 4 && m.rows.find(r => r.key === "hip").v === 112, "línea base: 4 medidas, cadera 112 cm");
const w = await as(ME, "select weight_kg::float w, is_bioimpedance_estimate e from public.body_metrics");
ok(w.rows[0].w === 81 && w.rows[0].e === false, "peso 81 kg, no marcado como bioimpedancia");
ok((await as(ME, "select count(*)::int n from public.exercises")).rows[0].n === 17, "17 ejercicios del catálogo");
await as(ME, "select public.seed_my_baseline()");
ok((await as(ME, "select count(*)::int n from public.measurements")).rows[0].n === 4, "la carga de la línea base no se duplica");

ok((await as(OTHER, "select count(*)::int n from public.measurements")).rows[0].n === 0, "RLS: otra cuenta no ve tus medidas");
let blocked = false;
try { await as(OTHER, `insert into public.measurements (user_id, measured_on, key, label, value_cm) values ('${ME}', current_date, 'waist', 'Cintura', 80)`); } catch { blocked = true; }
ok(blocked, "RLS: otra cuenta no puede escribir en tus datos");
const upd = await as(OTHER, "update public.measurements set value_cm = 1 returning id");
ok(upd.rows.length === 0, "RLS: otra cuenta no puede modificar tus datos");

let neg = false;
try { await as(ME, "insert into public.point_rules (action, points) values ('castigo', -5)"); } catch { neg = true; }
ok(neg, "no se permiten puntos negativos");

await as(ME, `insert into public.wellbeing_logs (logged_on, kind, zone, side, intensity, red_flags) values (current_date, 'molestia', 'hombro', 'derecho', 4, '{hormigueo}')`);
const rf = await as(ME, "select needs_professional from public.wellbeing_logs where cardinality(red_flags) > 0");
ok(rf.rows[0].needs_professional === true, "una señal de alarma marca el aviso sanitario");

await db.transaction(async (tx) => {
  await tx.exec(`set local role authenticated; select set_config('request.jwt.claim.sub', '${ME}', true); select set_config('app.actor', 'chatgpt', true);`);
  await tx.query(`insert into public.coach_proposals (kind, title, content) values ('sesion', 'Lunes: tren inferior', '{}')`);
});
const aud = await as(ME, "select actor::text a from public.audit_log where table_name='coach_proposals'");
ok(aud.rows[0]?.a === "chatgpt", "auditoría: registra que el cambio vino de ChatGPT");
const audSeed = await as(ME, "select count(*)::int n from public.audit_log where actor='seed'");
ok(audSeed.rows[0].n > 0, "auditoría: la carga inicial queda registrada como 'seed'");
ok((await as(OTHER, "select count(*)::int n from public.audit_log")).rows[0].n === 0, "auditoría: otra cuenta no ve tu historial");
let audEdit = false;
try { const r = await as(ME, "delete from public.audit_log returning id"); audEdit = r.rows.length === 0; } catch { audEdit = true; }
ok(audEdit, "auditoría: el historial no se puede borrar");

const cyc = await as(ME, "select ends_on::text e from public.cycles");
ok(cyc.rows[0].e === "2027-03-14", "ciclo 1: 12 semanas, del 21/12/2026 al 14/03/2027");

await as(ME, `insert into storage.objects (bucket_id, name) values ('private', '${ME}/progreso/frontal.jpg')`);
ok((await as(OTHER, "select count(*)::int n from storage.objects")).rows[0].n === 0, "fotos: otra cuenta no ve tus archivos");
let stBlocked = false;
try { await as(OTHER, `insert into storage.objects (bucket_id, name) values ('private', '${ME}/progreso/x.jpg')`); } catch { stBlocked = true; }
ok(stBlocked, "fotos: nadie puede subir a tu carpeta");
const stUpd = await as(ME, `update storage.objects set name = name || '.bak' returning id`);
ok(stUpd.rows.length === 0, "fotos: una foto subida no se puede modificar");

console.log(`\n${pass} OK, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
