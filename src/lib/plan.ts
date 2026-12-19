// Semana de referencia definida en el documento de coaching (19/12/2026).
// Es orientativa: ChatGPT puede proponer cambios y tú los confirmas.
// Cuando exista la base de datos, esta plantilla se guardará en `planned_sessions` y se podrá editar.

export type SessionKind = "fuerza" | "clase" | "movilidad" | "paseo" | "descanso";

export interface ReferenceDay {
  weekday: number; // 1 = lunes … 7 = domingo (ISO)
  short: string;
  tag: string;
  title: string;
  focus: string;
  kind: SessionKind;
  maxMinutes?: number;
  shortAlternative: string;
}

export const REFERENCE_WEEK: ReferenceDay[] = [
  { weekday: 1, short: "L", tag: "TI", title: "Tren inferior y glúteos", focus: "Fuerza en máquinas · sesión de referencia", kind: "fuerza", maxMinutes: 60, shortAlternative: "Versión corta de 15 minutos con los dos ejercicios principales." },
  { weekday: 2, short: "M", tag: "DA", title: "Descanso activo o clase dirigida", focus: "BodyPump o funcional si encaja con tu recuperación", kind: "clase", maxMinutes: 60, shortAlternative: "Paseo de 15 minutos." },
  { weekday: 3, short: "X", tag: "M", title: "Movilidad o paseo", focus: "Movilidad y trabajo postural", kind: "movilidad", shortAlternative: "Movilidad suave de 15 minutos." },
  { weekday: 4, short: "J", tag: "C", title: "BodyPump o funcional", focus: "Segunda oportunidad de clase dirigida", kind: "clase", maxMinutes: 60, shortAlternative: "Paseo de 15 minutos." },
  { weekday: 5, short: "V", tag: "TS", title: "Tren superior, espalda y core", focus: "Fuerza en máquinas", kind: "fuerza", maxMinutes: 60, shortAlternative: "Versión corta de 15 minutos de espalda y core." },
  { weekday: 6, short: "S", tag: "P", title: "Paseo o actividad libre", focus: "Movimiento suave, sin zona concreta", kind: "paseo", shortAlternative: "Un paseo de 15 minutos también cuenta." },
  { weekday: 7, short: "D", tag: "D", title: "Descanso", focus: "Recuperar también es parte del proceso", kind: "descanso", shortAlternative: "Nada obligatorio hoy." },
];

export const WEEK_LEGEND =
  "TI tren inferior y glúteos · DA descanso activo o clase · M movilidad o paseo · C clase dirigida · TS tren superior, espalda y core · P paseo libre · D descanso";

// Objetivos orientativos de la semana (configurables cuando exista la base de datos)
export const WEEKLY_GOALS = [
  { id: "strength", label: "Sesiones de fuerza", target: "2" },
  { id: "classes", label: "Clases dirigidas", target: "1–2" },
  { id: "steps", label: "Días de 10.000 pasos", target: "2" },
] as const;
