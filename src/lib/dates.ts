export const TZ = "Europe/Madrid";

/** Fecha y día de la semana ISO (1 = lunes) en Europe/Madrid, sea cual sea la zona del servidor. */
export function todayInMadrid(now: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", weekday: "short",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const map: Record<string, number> = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };
  return { iso: `${get("year")}-${get("month")}-${get("day")}`, weekday: map[get("weekday")] ?? 1 };
}

export function longDateEs(now: Date = new Date()) {
  const s = new Intl.DateTimeFormat("es-ES", { timeZone: TZ, weekday: "long", day: "numeric", month: "long" }).format(now);
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function formatDateEs(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}
