# PROJECT_STATUS — MY GLOW UP

Actualizado: 20/12/2026 · Fase 1 (MVP), tareas 1–3 de 11 completas.

App publicada: https://my-glow-up-smoky.vercel.app · Código: github.com/laurallopas-creator/my-glow-up

## Construido y probado

| Tarea | Qué incluye | Cómo se ha probado |
| --- | --- | --- |
| 1. Base | Next.js 15 + TypeScript + Tailwind 4, PWA (manifest, iconos, service worker sin caché de datos personales, página sin conexión), cabeceras de seguridad | `npm run build` sin errores; las 10 rutas responden 200; manifest válido |
| 2. Sistema visual y navegación | Colores, tipografía (Inter y Space Grotesk servidas desde el propio proyecto), tarjetas, barra inferior en móvil y menú lateral en ordenador, 5 pestañas + HOY NO PUEDO | Capturas a 390×844 (iPhone) y 1280×800 (ordenador), sin errores en consola |
| 1b. Inicio de sesión | Email y contraseña (funciona en la app instalada en el iPhone), solo el email autorizado (`ALLOWED_EMAIL`), carga automática de la línea base al entrar la primera vez, cerrar sesión en Perfil | Contra la base de datos real: sin sesión toda la app redirige a /login; un email no autorizado y una contraseña incorrecta reciben el mismo mensaje genérico |
| 2b. HOY NO PUEDO sencillo | 4 opciones con su plan, sin IA y sin guardar todavía | Probado pulsando opciones en el navegador |
| 3. Base de datos (aplicada en Supabase) | 31 tablas con RLS, auditoría de cambios con origen (app, chatgpt, claude…), bucket privado de fotos sin posibilidad de modificar una foto subida, función para cargar tu línea base | `npm run test:db`: 21 pruebas OK en PostgreSQL local (PGlite) con una simulación de Supabase |

## Qué funciona hoy

- La app abre, se navega y se ve correctamente en iPhone y ordenador.
- Inicio muestra la sugerencia del día según la semana de referencia, en hora de Madrid.
- Progreso y Perfil muestran tu línea base real.
- HOY NO PUEDO responde a las cuatro situaciones.

## Qué falta (no funciona todavía)

- **Las pantallas aún no leen ni guardan datos** (tareas 4–11). Los contadores muestran «—» y los accesos rápidos están desactivados a propósito.
- Cuenta creada y confirmada el 20/12/2026; línea base cargada en la base de datos (perfil, peso, 4 medidas, objetivos, ejercicios).
- Recomendado: desactivar nuevos registros en Supabase (Authentication › Sign In / Providers › Allow new users to sign up).
- Tareas 4–11: perfil editable, registro de peso y medidas con gráficas, fotos, entrenamiento serie a serie, alimentación, actividad y bienestar, calendario, exportación.
- PDF de la nutricionista: no recibido.
- Fotos iniciales: no recibidas (se subirán directamente a la app).

## Integraciones

| Integración | Estado |
| --- | --- |
| Supabase | Proyecto `my-glow-up` creado (París, plan gratuito). Esquema aplicado y verificado: 31 tablas con RLS, bucket privado, sin avisos de seguridad |
| Vercel | Desplegada en https://my-glow-up-smoky.vercel.app; se actualiza sola con cada cambio en GitHub |
| ChatGPT | No configurada (fase 2) |
| Claude (MCP) | No configurada (fase 2) |
| Apple Health / báscula | No configurada (fase 2, vía Atajos de iOS) |

## Errores conocidos

Ninguno detectado en lo construido.

## Supuestos tomados (revisables)

- El ciclo 1 de 12 semanas empieza el lunes 21/12/2026.
- HOY NO PUEDO sencillo dentro del MVP; MI COACH en la app limitado a resúmenes y propuestas de ChatGPT; integraciones antes que inteligencia en la app.

## Próximo paso

Conexión con ChatGPT (depende de su plan: con Plus/Pro probablemente solo lectura) y tareas 4–11.
