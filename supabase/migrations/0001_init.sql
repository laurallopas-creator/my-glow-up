-- MY GLOW UP · esquema inicial (fase 1)
-- Una sola base de datos compartida por la app, ChatGPT y Claude.
-- Todas las tablas: user_id, created_at, updated_at, source, y Row Level Security (cada fila solo es visible para su dueña).

-- gen_random_uuid() viene incluido en PostgreSQL 13+ (Supabase usa 15+).

-- ───────────────────────── Utilidades ─────────────────────────

-- Origen de cada registro
create type public.data_source as enum ('app', 'chatgpt', 'claude', 'import', 'apple_health', 'seed');

create or replace function public.set_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

-- Columnas comunes (se repiten en cada tabla para que el esquema sea explícito y legible)
-- id uuid · user_id uuid · created_at · updated_at · source

-- ───────────────────────── Perfil ─────────────────────────

create table public.profiles (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  display_name text,
  birth_date date,
  height_cm numeric(5,1) check (height_cm between 100 and 250),
  timezone text not null default 'Europe/Madrid',
  units text not null default 'metric' check (units = 'metric'),
  rest_habit text,
  main_goal text not null default 'recomposición corporal',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

create table public.goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  key text not null,                         -- strength_sessions, classes, steps_days, protein…
  label text not null,
  target_min numeric,
  target_max numeric,
  unit text,
  valid_from date not null default current_date,
  valid_to date,
  proposed_by public.data_source not null default 'app',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

-- ───────────────────────── Alimentación ─────────────────────────

create table public.nutrition_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  plan_date date not null,                   -- fecha de la pauta de la nutricionista
  version int not null default 1,
  pdf_path text,                             -- ruta privada en Storage (bucket private)
  change_notes text,                         -- cualquier cambio respecto al PDF se indica aquí
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

create table public.plan_meals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  plan_id uuid not null references public.nutrition_plans(id) on delete cascade,
  weekday smallint check (weekday between 1 and 7),  -- null = cualquier día
  category text not null check (category in ('desayuno','media_manana','comida','merienda','cena','extras')),
  option_label text,
  description text not null,
  comments text,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

create table public.nutrition_targets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kcal numeric, protein_g numeric, carbs_g numeric, fat_g numeric,
  origin text not null default 'nutricionista' check (origin in ('nutricionista','propio','chatgpt')),
  valid_from date not null default current_date,
  valid_to date,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

create table public.foods (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null,
  default_category text check (default_category in ('desayuno','media_manana','comida','merienda','cena','extras')),
  items jsonb not null default '[]',         -- ingredientes y cantidades habituales
  kcal numeric, protein_g numeric, carbs_g numeric, fat_g numeric,
  is_habitual boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

create table public.meal_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  eaten_on date not null,
  eaten_at time,
  category text not null check (category in ('desayuno','media_manana','comida','merienda','cena','extras')),
  status text not null default 'realizada' check (status in ('planificada','realizada','sustituida','libre')),
  plan_meal_id uuid references public.plan_meals(id) on delete set null,
  photo_path text,
  kcal numeric, protein_g numeric, carbs_g numeric, fat_g numeric,
  is_estimate boolean not null default true,
  uncertainty text check (uncertainty in ('baja','media','alta')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

create table public.meal_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  meal_id uuid not null references public.meal_logs(id) on delete cascade,
  ingredient text not null,
  quantity numeric,                          -- null si no se puede identificar
  unit text,
  kcal numeric, protein_g numeric, carbs_g numeric, fat_g numeric,
  confidence text check (confidence in ('baja','media','alta')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

-- ───────────────────────── Entrenamiento ─────────────────────────

create table public.exercises (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null,
  muscle_group text not null,
  equipment text,
  alternatives text[] not null default '{}',
  avoid_note text,                           -- p. ej. "evitar si molesta el hombro derecho"
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app',
  unique (user_id, name)
);

create table public.workout_templates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null,
  kind text not null check (kind in ('fuerza','clase','movilidad','paseo','descanso')),
  focus text,
  est_minutes int check (est_minutes between 0 and 180),
  is_short_version boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

create table public.template_exercises (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  template_id uuid not null references public.workout_templates(id) on delete cascade,
  exercise_id uuid not null references public.exercises(id) on delete restrict,
  sort_order int not null default 0,
  sets int, reps_min int, reps_max int,
  ref_weight_kg numeric, target_rir numeric, rest_seconds int,
  alternative_exercise_id uuid references public.exercises(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

create table public.planned_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  planned_on date not null,
  original_date date,                        -- si se movió de día
  template_id uuid references public.workout_templates(id) on delete set null,
  title text not null,
  kind text not null check (kind in ('fuerza','clase','movilidad','paseo','descanso')),
  est_minutes int,
  status text not null default 'planificada' check (status in ('planificada','hecha','movida','omitida','descanso')),
  proposal_id uuid,                          -- propuesta de ChatGPT que la originó (fk abajo)
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

create table public.workout_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  performed_on date not null,
  planned_session_id uuid references public.planned_sessions(id) on delete set null,
  title text not null,
  kind text not null check (kind in ('fuerza','clase','movilidad','paseo','descanso')),
  duration_min int check (duration_min between 0 and 300),
  feeling smallint check (feeling between 1 and 5),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

create table public.exercise_sets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  session_id uuid not null references public.workout_sessions(id) on delete cascade,
  exercise_id uuid not null references public.exercises(id) on delete restrict,
  was_alternative boolean not null default false,
  set_number int not null check (set_number > 0),
  reps int check (reps >= 0),
  weight_kg numeric check (weight_kg >= 0),
  rir numeric check (rir between 0 and 10),
  rest_seconds int,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

-- ───────────────────────── Cuerpo ─────────────────────────

create table public.body_metrics (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  measured_on date not null,
  weight_kg numeric check (weight_kg between 20 and 300),
  body_fat_pct numeric, muscle_mass_kg numeric, body_water_pct numeric, visceral_fat numeric, bmi numeric,
  is_bioimpedance_estimate boolean not null default true,  -- siempre estimación si viene de báscula
  device text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

create table public.measurements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  measured_on date not null,
  key text not null,                         -- waist, abdomen, hip, thigh, arm o personalizada
  label text not null,
  value_cm numeric not null check (value_cm > 0),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

create table public.progress_photos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  taken_on date not null,
  view text not null check (view in ('frontal','lateral','espalda')),
  storage_path text not null,                -- bucket privado; nunca se modifica el archivo
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

-- ───────────────────────── Actividad y bienestar ─────────────────────────

create table public.daily_activity (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day date not null,
  steps int check (steps >= 0),
  distance_km numeric check (distance_km >= 0),
  active_minutes int check (active_minutes >= 0),
  sleep_hours numeric check (sleep_hours between 0 and 24),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app',
  unique (user_id, day)
);

create table public.wellbeing_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  logged_on date not null,
  kind text not null check (kind in ('agujetas','fatiga','molestia')),
  zone text,                                 -- hombro, cuello, piernas…
  side text check (side in ('izquierdo','derecho','ambos','central')),
  intensity smallint check (intensity between 0 and 10),
  trigger_note text,                         -- qué la provoca
  red_flags text[] not null default '{}',    -- hormigueo, perdida_fuerza, dolor_persistente, sintoma_nuevo
  needs_professional boolean generated always as (cardinality(red_flags) > 0) stored,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

create table public.availability (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day date not null,
  minutes_available int check (minutes_available between 0 and 600),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app',
  unique (user_id, day)
);

-- ───────────────────────── Seguimiento ─────────────────────────

create table public.cycles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  number int not null,
  starts_on date not null,
  ends_on date generated always as (starts_on + 83) stored,  -- 12 semanas
  final_report jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app',
  unique (user_id, number)
);

create table public.weekly_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  week_start date not null,
  week_level text check (week_level in ('ideal','realista','supervivencia')),
  answers jsonb not null default '{}',
  summary text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app',
  unique (user_id, week_start)
);

create table public.checkins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day date not null,
  reason text not null check (reason in ('q15','tired','noTime','motivation')),
  outcome text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

create table public.coach_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  period text not null check (period in ('diario','semanal','ciclo','mensual')),
  period_start date not null,
  content text not null,
  data_snapshot jsonb not null default '{}', -- los datos exactos usados, para no inventar
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

create table public.coach_proposals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null check (kind in ('sesion','comida','cambio_plan','objetivo','otro')),
  for_date date,
  title text not null,
  content jsonb not null default '{}',
  reason text,
  status text not null default 'pendiente' check (status in ('pendiente','aceptada','editada','descartada')),
  decided_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'chatgpt'
);

alter table public.planned_sessions
  add constraint planned_sessions_proposal_fk foreign key (proposal_id) references public.coach_proposals(id) on delete set null;

create table public.personal_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  noted_on date not null default current_date,
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

-- ───────────────────────── Motivación ─────────────────────────

create table public.point_rules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  action text not null,                      -- entrenamiento, registro_alimentacion, pasos, descanso, revision
  points int not null check (points >= 0),   -- nunca negativos: no se penaliza
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app',
  unique (user_id, action)
);

create table public.point_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day date not null,
  action text not null,
  points int not null check (points >= 0),
  ref_table text, ref_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

create table public.achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  key text not null,
  label text not null,
  achieved_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app',
  unique (user_id, key)
);

-- ───────────────────────── Sistema ─────────────────────────

create table public.api_clients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (name in ('chatgpt','claude','shortcut')),
  token_hash text not null,                  -- solo el hash; el token se muestra una vez
  scopes text[] not null default '{}',       -- p. ej. read:all, write:meals, write:proposals
  last_used_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source public.data_source not null default 'app'
);

create table public.audit_log (
  id bigint generated always as identity primary key,
  user_id uuid,
  table_name text not null,
  operation text not null check (operation in ('INSERT','UPDATE','DELETE')),
  row_id text,
  actor public.data_source,
  old_data jsonb,
  new_data jsonb,
  created_at timestamptz not null default now()
);

-- ───────────────────────── Índices ─────────────────────────

create index on public.meal_logs (user_id, eaten_on);
create index on public.meal_items (meal_id);
create index on public.plan_meals (plan_id, weekday, category);
create index on public.planned_sessions (user_id, planned_on);
create index on public.workout_sessions (user_id, performed_on);
create index on public.exercise_sets (session_id);
create index on public.exercise_sets (user_id, exercise_id, created_at);
create index on public.body_metrics (user_id, measured_on);
create index on public.measurements (user_id, key, measured_on);
create index on public.progress_photos (user_id, taken_on);
create index on public.wellbeing_logs (user_id, logged_on);
create index on public.coach_proposals (user_id, status);
create index on public.point_events (user_id, day);
create index on public.audit_log (user_id, created_at);

-- ───────────────────────── Auditoría ─────────────────────────
-- Cada cambio queda registrado con su valor anterior y nuevo y con quién lo hizo.
-- La API fija `app.actor` ('chatgpt', 'claude', 'import'…) antes de escribir; por defecto, 'app'.

create or replace function public.audit_row() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_actor public.data_source := coalesce(nullif(current_setting('app.actor', true), ''), 'app')::public.data_source;
  v_row jsonb := case when tg_op = 'DELETE' then to_jsonb(old) else to_jsonb(new) end;
begin
  insert into public.audit_log (user_id, table_name, operation, row_id, actor, old_data, new_data)
  values (
    coalesce((v_row ->> 'user_id')::uuid, auth.uid()),
    tg_table_name,
    tg_op,
    coalesce(v_row ->> 'id', v_row ->> 'user_id'),
    v_actor,
    case when tg_op in ('UPDATE','DELETE') then to_jsonb(old) end,
    case when tg_op in ('INSERT','UPDATE') then to_jsonb(new) end
  );
  return coalesce(new, old);
end $$;

-- ───────────────────────── RLS, triggers ─────────────────────────

do $$
declare t text;
begin
  foreach t in array array[
    'profiles','goals','nutrition_plans','plan_meals','nutrition_targets','foods','meal_logs','meal_items',
    'exercises','workout_templates','template_exercises','planned_sessions','workout_sessions','exercise_sets',
    'body_metrics','measurements','progress_photos','daily_activity','wellbeing_logs','availability',
    'cycles','weekly_reviews','checkins','coach_reports','coach_proposals','personal_notes',
    'point_rules','point_events','achievements','api_clients'
  ] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('alter table public.%I force row level security', t);
    execute format('create policy %I on public.%I for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t || '_owner', t);
    execute format('create trigger %I before update on public.%I for each row execute function public.set_updated_at()', t || '_updated_at', t);
    if t <> 'api_clients' then
      execute format('create trigger %I after insert or update or delete on public.%I for each row execute function public.audit_row()', t || '_audit', t);
    end if;
  end loop;
end $$;

-- El historial solo se lee; nadie lo edita desde la app
alter table public.audit_log enable row level security;
alter table public.audit_log force row level security;
create policy audit_log_read on public.audit_log for select to authenticated using (user_id = (select auth.uid()));

-- ───────────────────────── Almacenamiento privado ─────────────────────────
-- Bucket privado: las fotos solo se sirven con URLs firmadas temporales.
-- Ruta obligatoria: <user_id>/<carpeta>/<archivo>

insert into storage.buckets (id, name, public) values ('private', 'private', false)
on conflict (id) do nothing;

create policy private_owner_select on storage.objects for select to authenticated
  using (bucket_id = 'private' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy private_owner_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'private' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy private_owner_delete on storage.objects for delete to authenticated
  using (bucket_id = 'private' and (storage.foldername(name))[1] = (select auth.uid())::text);
-- Sin política de UPDATE: una foto subida no se puede sobrescribir ni alterar.

-- Las funciones de trigger no deben poder llamarse desde la API
revoke execute on function public.audit_row() from public, anon, authenticated;
revoke execute on function public.set_updated_at() from public, anon, authenticated;
