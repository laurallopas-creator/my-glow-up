import { Card, CardTitle, PageHeader, Pending } from "@/components/ui";
import { BASELINE } from "@/lib/baseline";
import { formatDateEs } from "@/lib/dates";

export default function ProgresoPage() {
  return (
    <>
      <PageHeader kicker="Ciclo 1 · Construir" title="Progreso" />

      <Card className="flex flex-col gap-3">
        <CardTitle aside={`Línea base ${formatDateEs(BASELINE.date)}`}>Peso</CardTitle>
        <p className="font-display text-[40px] font-semibold leading-none">
          {BASELINE.weightKgApprox} <span className="text-lg text-muted">kg aprox.</span>
        </p>
        <Pending>La media semanal y la tendencia aparecerán tras dos semanas de registros.</Pending>
      </Card>

      <Card className="flex flex-col gap-3">
        <CardTitle aside="No son valores clínicos">Medidas</CardTitle>
        <div className="grid grid-cols-3 gap-2.5">
          {BASELINE.measurements.map((m) => (
            <div key={m.key} className="flex flex-col gap-1 rounded-xl bg-surface-2 p-3">
              <span className="text-xs text-muted">{m.label}</span>
              <span className="font-display text-lg font-semibold">{m.cm === null ? "Pendiente" : `${m.cm} cm`}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="flex flex-col gap-3">
        <CardTitle aside="Privadas, sin retoques">Fotos</CardTitle>
        <Pending>Las fotos frontal, lateral y de espalda se guardarán en almacenamiento privado (tarea 6), con comparador entre fechas.</Pending>
      </Card>
    </>
  );
}
