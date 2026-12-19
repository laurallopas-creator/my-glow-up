# CHATGPT_INTEGRATION — MY GLOW UP

Estado: **no configurada.** Se construye en la fase 2. Este documento se completará con instrucciones probadas; hasta entonces describe el diseño.

## Qué podrá hacer ChatGPT

Consultar el historial (comidas, entrenos, cargas, pasos, descanso, agujetas, molestias, peso, medidas, propuestas) y, si el plan lo permite, registrar lo que le cuentas y guardar **propuestas** que tú aceptas o descartas en la app. Nada entra en tu planificación sin tu confirmación.

## Cómo se conectará

- Servidor MCP propio en `/mcp`, sobre la misma base de datos.
- Autenticación con OAuth o token por cliente (`api_clients`), con permisos por herramienta.
- Herramientas de lectura previstas: `get_today`, `get_week_summary`, `get_meals`, `get_workouts`, `get_exercise_history`, `get_progress`, `get_wellbeing`, `get_nutrition_plan`, `get_proposals`.
- Herramientas de escritura previstas: `log_meal`, `log_workout`, `log_weight`, `log_wellbeing`, `log_activity`, `create_proposal`.
- Todo cambio queda en `audit_log` con origen `chatgpt`.

## Limitación según el plan de ChatGPT (diciembre de 2026)

- OpenAI ofrece el soporte MCP completo, con escritura, en beta para Business, Enterprise y Edu.
- En Plus y Pro, los servidores MCP propios en modo desarrollador parecen limitados a lectura. Se comprobará en tu cuenta.
- Alternativa si solo puede leer: ChatGPT genera un bloque de texto con la propuesta y se pega en la app con «Importar de ChatGPT».
- Los GPT personalizados con Actions no se usan: OpenAI los está retirando.

## Respaldo manual

Exportación e importación JSON/CSV (fase 1, tarea 11) y `PROJECT_STATUS.md` para el intercambio de contexto.
