import { Card, Eyebrow, PageHeader, Pending } from "@/components/ui";
import { REFERENCE_WEEK, WEEK_LEGEND } from "@/lib/plan";
import { todayInMadrid } from "@/lib/dates";

export const dynamic = "force-dynamic";

export default function EntrenamientoPage() {
  const { weekday } = todayInMadrid();
  const next = REFERENCE_WEEK.find((d) => d.weekday >= weekday && d.kind === "fuerza") ?? REFERENCE_WEEK.find((d) => d.kind === "fuerza")!;

  return (
    <>
      <PageHeader kicker="Semana de referencia" title="Entrenamiento" />

      <section aria-label="Semana" className="grid grid-cols-7 gap-1.5">
        {REFERENCE_WEEK.map((d) => {
          const isToday = d.weekday === weekday;
          return (
            <div
              key={d.weekday}
              aria-current={isToday ? "date" : undefined}
              title={d.title}
              className={`flex flex-col items-center gap-1.5 rounded-xl border py-2.5 ${isToday ? "border-lime bg-lime/10" : "border-line bg-surface"}`}
            >
              <span className="text-[11px] text-muted">{d.short}</span>
              <span className={`text-[11px] font-semibold ${isToday ? "text-lime" : ""}`}>{d.tag}</span>
            </div>
          );
        })}
      </section>
      <p className="-mt-1.5 text-xs leading-relaxed text-muted">{WEEK_LEGEND}</p>

      <Card className="flex flex-col gap-3">
        <Eyebrow>Próxima sesión de fuerza</Eyebrow>
        <h2 className="font-display text-xl font-semibold">{next.title}</h2>
        <span className="text-[13px] text-muted">{next.focus} · máx. {next.maxMinutes} min</span>
        <Pending>Los ejercicios, series, repeticiones, peso de referencia, RIR y descansos los propondrá ChatGPT. El registro serie a serie llega en la tarea 7.</Pending>
      </Card>
    </>
  );
}
