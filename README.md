# MY GLOW UP

App personal de recomposición corporal, entrenamiento y hábitos. PWA para iPhone hecha con Next.js y Supabase.

Documentos: `PROJECT_SPEC.md` (qué es) · `PROJECT_STATUS.md` (en qué punto está) · `CHANGELOG.md` · `DATABASE_SCHEMA.md` · `CHATGPT_INTEGRATION.md`.

## Probar en local

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # comprobación de producción
npm run test:db      # pruebas de base de datos (no necesitan Supabase)
```

## Puesta en marcha (lo que necesitas crear tú)

1. **GitHub:** crea una cuenta y un repositorio privado `my-glow-up`. Sube este proyecto.
2. **Supabase** (plan gratuito): crea un proyecto en la región de Europa. En *SQL Editor*, ejecuta en orden `supabase/migrations/0001_init.sql` y `0002_seed_function.sql`. Copia la URL y la clave *anon* de *Project Settings › API*.
3. **Vercel** (plan Hobby): importa el repositorio de GitHub y añade las variables de `.env.example`.
4. **iPhone:** abre la dirección de Vercel en Safari → Compartir → *Añadir a pantalla de inicio*.

Nunca subas `.env.local` ni la clave `SUPABASE_SERVICE_ROLE_KEY` al repositorio ni la pegues en un chat.
