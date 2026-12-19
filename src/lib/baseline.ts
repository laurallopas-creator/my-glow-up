// Línea base indicada por la usuaria el 19/12/2026. No son valores clínicos.
// Se insertará en la base de datos como primer registro (ver supabase/seed.sql).
export const BASELINE = {
  date: "2026-12-19",
  ageYears: 29,
  heightCm: 166,
  weightKgApprox: 81,
  restHabit: "Más de 8 h",
  timezone: "Europe/Madrid",
  measurements: [
    { key: "waist", label: "Cintura", cm: 86 },
    { key: "abdomen", label: "Abdomen", cm: 97 },
    { key: "hip", label: "Cadera", cm: 112 },
    { key: "arm", label: "Brazo", cm: 35 },
    { key: "thigh", label: "Muslo", cm: null },
  ],
} as const;
