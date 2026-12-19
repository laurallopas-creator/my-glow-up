-- Carga tus datos de partida (19/12/2026) en tu cuenta.
-- Se ejecuta una sola vez, ya con la sesión iniciada: select public.seed_my_baseline();
-- Solo usa los datos que indicaste; nada inventado.

create or replace function public.seed_my_baseline() returns void
language plpgsql security invoker set search_path = public as $$
declare
  me uuid := auth.uid();
begin
  if me is null then
    raise exception 'Inicia sesión antes de cargar la línea base';
  end if;
  if exists (select 1 from public.profiles where user_id = me) then
    raise notice 'La línea base ya estaba cargada';
    return;
  end if;

  perform set_config('app.actor', 'seed', true);

  insert into public.profiles (user_id, height_cm, timezone, rest_habit, source)
  values (me, 166, 'Europe/Madrid', 'Más de 8 h', 'seed');

  -- Peso aproximado, registrado a mano (no es bioimpedancia)
  insert into public.body_metrics (user_id, measured_on, weight_kg, is_bioimpedance_estimate, notes, source)
  values (me, '2026-12-19', 81, false, 'Peso aproximado de partida', 'seed');

  insert into public.measurements (user_id, measured_on, key, label, value_cm, source) values
    (me, '2026-12-19', 'waist',   'Cintura', 86,  'seed'),
    (me, '2026-12-19', 'abdomen', 'Abdomen', 97,  'seed'),
    (me, '2026-12-19', 'hip',     'Cadera',  112, 'seed'),
    (me, '2026-12-19', 'arm',     'Brazo',   35,  'seed');
  -- Muslo: pendiente de medir

  insert into public.goals (user_id, key, label, target_min, target_max, unit, valid_from, source) values
    (me, 'strength_sessions', 'Sesiones de fuerza',   2, 2,     'sesiones/semana', '2026-12-19', 'seed'),
    (me, 'classes',           'Clases dirigidas',     1, 2,     'clases/semana',   '2026-12-19', 'seed'),
    (me, 'steps_days',        'Días de 10.000 pasos', 2, 2,     'días/semana',     '2026-12-19', 'seed'),
    (me, 'session_minutes',   'Duración habitual',    null, 60, 'min/sesión',      '2026-12-19', 'seed');

  insert into public.point_rules (user_id, action, points, source) values
    (me, 'entrenamiento', 20, 'seed'),
    (me, 'registro_alimentacion', 5, 'seed'),
    (me, 'objetivo_pasos', 10, 'seed'),
    (me, 'registro_descanso', 5, 'seed'),
    (me, 'revision_semanal', 10, 'seed');

  insert into public.achievements (user_id, key, label, source) values
    (me, 'first_week', 'Primera semana registrada', 'seed'),
    (me, 'first_month', 'Primer mes de constancia', 'seed'),
    (me, 'ten_workouts', 'Diez entrenamientos', 'seed'),
    (me, 'first_progression', 'Primera progresión de cargas', 'seed'),
    (me, 'four_weeks_habits', 'Cuatro semanas de hábitos', 'seed'),
    (me, 'first_cycle', 'Primer ciclo de 12 semanas', 'seed');

  -- Catálogo de ejercicios de tu especificación
  insert into public.exercises (user_id, name, muscle_group, source) values
    (me, 'Hip thrust', 'glúteo', 'seed'),
    (me, 'Hack squat', 'cuádriceps', 'seed'),
    (me, 'Sentadilla', 'cuádriceps', 'seed'),
    (me, 'Prensa', 'cuádriceps', 'seed'),
    (me, 'Extensión de cuádriceps', 'cuádriceps', 'seed'),
    (me, 'Curl femoral', 'isquiotibiales', 'seed'),
    (me, 'Zancadas', 'glúteo', 'seed'),
    (me, 'Patada de glúteo', 'glúteo', 'seed'),
    (me, 'Abducción', 'glúteo medio', 'seed'),
    (me, 'Jalón ancho', 'espalda', 'seed'),
    (me, 'Jalón estrecho', 'espalda', 'seed'),
    (me, 'Remo', 'espalda', 'seed'),
    (me, 'Elevaciones laterales', 'hombro', 'seed'),
    (me, 'Face pulls', 'estabilidad escapular', 'seed'),
    (me, 'Curl de bíceps', 'bíceps', 'seed'),
    (me, 'Extensión de tríceps', 'tríceps', 'seed'),
    (me, 'Ejercicios de core', 'core', 'seed');

  -- Comidas habituales (referencias, no reglas)
  insert into public.foods (user_id, name, default_category, items, is_habitual, source) values
    (me, 'Desayuno habitual', 'desayuno',
      '[{"ingredient":"Tostada integral"},{"ingredient":"Jamón o jamón York"},{"ingredient":"Queso"},{"ingredient":"Matcha con bebida de almendras"}]', true, 'seed'),
    (me, 'Merienda habitual', 'merienda',
      '[{"ingredient":"Café"},{"ingredient":"Bebida de almendras","quantity":100,"unit":"ml"}]', true, 'seed');

  -- Molestia que indicaste (sin diagnóstico)
  insert into public.wellbeing_logs (user_id, logged_on, kind, zone, side, notes, source)
  values (me, '2026-12-19', 'molestia', 'hombro hacia el cuello', 'derecho',
          'Posiblemente relacionada con el uso del ratón; sin diagnóstico. Asimetría visual: hombro izquierdo más bajo.', 'seed');

  insert into public.cycles (user_id, number, starts_on, source) values (me, 1, '2026-12-21', 'seed');
end $$;

revoke execute on function public.seed_my_baseline() from public, anon;
grant execute on function public.seed_my_baseline() to authenticated;
