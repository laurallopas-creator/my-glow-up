# DATABASE_SCHEMA — MY GLOW UP

Fuente de verdad: `supabase/migrations/0001_init.sql` y `0002_seed_function.sql`. Pruebas: `npm run test:db`.

## Reglas comunes

- Todas las tablas tienen `user_id` (dueña del dato), `created_at`, `updated_at` (se actualiza sola) y `source` (`app`, `chatgpt`, `claude`, `import`, `apple_health`, `seed`).
- **Row Level Security** forzada en todas: cada usuaria solo ve y modifica sus filas.
- **Auditoría:** cada inserción, cambio o borrado se copia en `audit_log` con el valor anterior, el nuevo y el origen (`app.actor`). El historial solo se puede leer.
- Las estimaciones se marcan: `meal_logs.is_estimate`, `meal_items.confidence`, `body_metrics.is_bioimpedance_estimate`.
- Los puntos nunca son negativos (no se penaliza).

## Tablas (31)

| Bloque | Tabla | Contenido |
| --- | --- | --- |
| Perfil | `profiles` | Altura, zona horaria, unidades, descanso habitual, objetivo |
| Perfil | `goals` | Objetivos semanales con rango (mín.–máx.), vigencia y quién los propuso |
| Alimentación | `nutrition_plans` | Pauta de la nutricionista: fecha, versión, PDF en Storage, notas de cambios |
| Alimentación | `plan_meals` | Comidas previstas por día y categoría, opciones y comentarios |
| Alimentación | `nutrition_targets` | Objetivos de kcal y macros, origen y vigencia |
| Alimentación | `foods` | Comidas frecuentes y habituales |
| Alimentación | `meal_logs` | Fecha, hora, categoría, estado (planificada, realizada, sustituida, libre), foto, macros, incertidumbre, notas |
| Alimentación | `meal_items` | Ingredientes con cantidad (vacía si no se identifica), macros y confianza |
| Entrenamiento | `exercises` | Catálogo: grupo muscular, equipo, alternativas, nota de qué evitar |
| Entrenamiento | `workout_templates` | Sesiones tipo y versiones cortas, duración estimada |
| Entrenamiento | `template_exercises` | Series, rango de repeticiones, peso de referencia, RIR, descanso, alternativa |
| Entrenamiento | `planned_sessions` | Plan por fecha, día original si se movió, estado, propuesta de origen |
| Entrenamiento | `workout_sessions` | Sesión hecha: duración, sensaciones (1–5), notas |
| Entrenamiento | `exercise_sets` | Serie a serie: reps, kg, RIR, descanso, si fue ejercicio alternativo |
| Cuerpo | `body_metrics` | Peso y composición (grasa, músculo, agua, visceral, IMC), dispositivo |
| Cuerpo | `measurements` | Medidas por clave (cintura, abdomen, cadera, muslo, brazo o personalizada) |
| Cuerpo | `progress_photos` | Vista (frontal, lateral, espalda) y ruta privada en Storage |
| Actividad | `daily_activity` | Pasos, distancia, minutos activos, horas de sueño (uno por día) |
| Bienestar | `wellbeing_logs` | Agujetas, fatiga, molestias: zona, lado, intensidad 0–10, desencadenante, señales de alarma; `needs_professional` se calcula solo |
| Bienestar | `availability` | Minutos disponibles por día |
| Seguimiento | `cycles` | Ciclos de 12 semanas (fin calculado) e informe final |
| Seguimiento | `weekly_reviews` | Nivel de semana (ideal, realista, supervivencia), respuestas, resumen |
| Seguimiento | `checkins` | Usos de HOY NO PUEDO |
| Seguimiento | `coach_reports` | Informes con los datos exactos que usaron |
| Seguimiento | `coach_proposals` | Propuestas de ChatGPT: tipo, fecha, contenido, motivo, estado (pendiente, aceptada, editada, descartada) |
| Seguimiento | `personal_notes` | Observaciones personales |
| Motivación | `point_rules` | Puntos por acción, configurables |
| Motivación | `point_events` | Puntos ganados |
| Motivación | `achievements` | Logros y fecha en que se consiguieron |
| Sistema | `api_clients` | Tokens de ChatGPT, Claude y Atajos (solo el hash) con sus permisos |
| Sistema | `audit_log` | Historial de cambios |

## Almacenamiento

Bucket `private` (no público). Ruta obligatoria `<user_id>/<carpeta>/<archivo>`. Se puede leer, subir y borrar lo propio; **no se puede sobrescribir** una foto subida. Se sirve con URLs firmadas temporales.

## Línea base

`select public.seed_my_baseline();` (con la sesión iniciada) carga una sola vez: perfil, peso aproximado, 4 medidas, objetivos, puntos, logros, 17 ejercicios, comidas habituales, la molestia del hombro y el ciclo 1 (desde el 21/12/2026).
