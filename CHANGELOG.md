# CHANGELOG — MY GLOW UP

## 0.2.0 · 20/12/2026

### Añadido
- Inicio de sesión con email y contraseña, restringido al email autorizado; cierre de sesión en Perfil.
- Al entrar por primera vez se cargan los datos de partida (`seed_my_baseline`).
- Toda la app exige sesión salvo /login y /offline.

### Cambiado
- El service worker ya no guarda pantallas en caché (llevan datos personales); solo la página sin conexión.

### Decisiones
- Contraseña en vez de enlace por correo: en iPhone, la app instalada no comparte sesión con Safari y el enlace no dejaría la sesión abierta dentro de la app.

## 0.1.1 · 19/12/2026

### Añadido
- Proyecto Supabase `my-glow-up` (región París, plan gratuito) con el esquema aplicado.
- Prueba real en Supabase de la carga de la línea base y la auditoría (dentro de una transacción deshecha: no quedan datos de prueba).

### Seguridad
- Políticas con `(select auth.uid())` y funciones de trigger sin permiso de ejecución desde la API. El revisor de seguridad de Supabase no muestra avisos.

## 0.1.0 · 19/12/2026

### Añadido
- Proyecto base Next.js 15 + TypeScript + Tailwind 4, instalable como PWA.
- Sistema visual oscuro con verde lima, navegación de 5 pestañas (barra inferior en móvil, lateral en ordenador).
- Pantallas Inicio, Alimentación, Entrenamiento, Progreso y Perfil con estados vacíos honestos (sin datos inventados).
- HOY NO PUEDO con reglas sencillas, sin IA.
- Migraciones de Supabase: 31 tablas, RLS, auditoría con origen del cambio, bucket privado de fotos, carga de la línea base.
- Pruebas de base de datos (`npm run test:db`).
- Documentación: PROJECT_SPEC, PROJECT_STATUS, DATABASE_SCHEMA, CHATGPT_INTEGRATION, README.

### Decisiones
- ChatGPT es el coach principal; la app registra y guarda sus propuestas hasta que la usuaria las confirma.
- Semana de referencia actualizada: tren inferior el lunes, tren superior el viernes, clases martes o jueves, 60 min máximo.
- Los GPT personalizados con Actions se descartan para la integración (OpenAI los está retirando); se usará un servidor MCP.
- La báscula Xiaomi S400 se integrará vía Xiaomi Home → Apple Health → Atajo de iOS (no hay API pública de Xiaomi).
- Tipografías servidas desde el propio proyecto (sin depender de Google Fonts en tiempo de ejecución).
