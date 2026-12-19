# PROJECT_SPEC — MY GLOW UP

Especificación funcional de referencia. Los textos originales completos están en `docs/spec/`:

- `01-prompt-maestro.md`: visión, requisitos, diseño, fases y criterios de aceptación.
- `02-sistema-coaching.md`: ChatGPT como coach principal, semana de referencia, postura y molestias, registro compartido.

Si este resumen y los originales no coinciden, mandan los originales. Cualquier cambio de decisión se anota en `CHANGELOG.md`.

## Principios

- Constancia antes que perfección. La app se adapta a la vida real, no al revés.
- «Yo cuento lo que me pasa, ChatGPT me ayuda a decidir y MY GLOW UP registra y organiza todo».
- No inventar datos. No simular integraciones que no existen. No diagnosticar.
- Sin déficit agresivo, sin compensaciones por comidas libres, sin culpabilizar ni penalizar el descanso.

## Papeles

| Quién | Papel |
| --- | --- |
| ChatGPT | Coach principal y dirección funcional: planifica, recomienda entrenos y comidas, valora recuperación, revisa progreso, prepara instrucciones para Claude |
| Claude | Desarrollo técnico: código, base de datos, integraciones, errores, documentación. No sustituye decisiones de coaching |
| MY GLOW UP | Registro y organización: una única base de datos compartida |

## Perfil de partida (19/12/2026, línea base, no clínica)

29 años · 166 cm · ~81 kg · cintura 86 · abdomen 97 · cadera 112 · brazo 35 · muslo pendiente · descanso > 8 h. Objetivo: recomposición corporal. Molestia en el hombro derecho hacia el cuello y asimetría visual (hombro izquierdo más bajo), sin diagnóstico.

## Semana de referencia (orientativa, la ajusta ChatGPT con tu confirmación)

| Día | Sesión |
| --- | --- |
| Lunes | Tren inferior y glúteos, fuerza en máquinas (sesión de referencia) |
| Martes | Descanso activo o BodyPump / funcional |
| Miércoles | Movilidad o paseo |
| Jueves | BodyPump o funcional |
| Viernes | Tren superior, espalda y core, fuerza en máquinas |
| Sábado | Paseo o actividad libre |
| Domingo | Descanso |

Objetivos: 2 sesiones de fuerza, 1–2 clases dirigidas, 2 días de 10.000 pasos. Sesiones de 60 minutos como máximo.

## Navegación

Inicio · Alimentación · Entrenamiento · Progreso · Perfil (barra inferior en móvil, menú lateral en ordenador). HOY NO PUEDO accesible desde Inicio.

## Decisiones técnicas

Next.js 15 + TypeScript + Tailwind 4 · Supabase (PostgreSQL con RLS, Auth, Storage privado) · Vercel · PWA instalable · API REST + servidor MCP para ChatGPT y Claude · exportación e importación JSON/CSV.

## Fases (orden propuesto, pendiente de validar)

1. MVP: base, sistema visual, datos, perfil, peso y medidas, fotos, entrenamiento, alimentación manual, actividad y bienestar, calendario, Inicio, HOY NO PUEDO sencillo, exportación.
2. Integraciones: API, MCP, propuestas de ChatGPT, acceso de Claude, importación, Atajo de iOS para Apple Health y báscula.
3. Inteligencia en la app: análisis de fotos de comida, resúmenes, revisión semanal, antiabandono completo.
4. Optimización: gamificación, comparativas, informes mensuales, notificaciones.
