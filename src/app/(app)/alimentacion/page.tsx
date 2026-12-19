import { Card, PageHeader, Pending } from "@/components/ui";
import { longDateEs } from "@/lib/dates";

export const dynamic = "force-dynamic";

const MEALS = [
  { name: "Desayuno", detail: "Habitual: tostada integral, jamón o York, queso y matcha con bebida de almendras" },
  { name: "Media mañana", detail: "Según tu pauta" },
  { name: "Comida", detail: "Según tu pauta" },
  { name: "Merienda", detail: "Habitual: café con unos 100 ml de bebida de almendras" },
  { name: "Cena", detail: "Según tu pauta" },
  { name: "Extras o picoteos", detail: "Sin registros" },
];

const STATES = [
  { label: "Planificada", cls: "border border-dashed border-[#5a6066] text-ink-soft" },
  { label: "Realizada", cls: "bg-lime font-semibold text-bg" },
  { label: "Sustituida", cls: "border border-[#7fa3ff] text-swap" },
  { label: "Libre", cls: "border border-[#f2a65a] text-free" },
];

export default function AlimentacionPage() {
  return (
    <>
      <PageHeader kicker={longDateEs()} title="Alimentación" />

      <Card className="flex flex-col gap-3">
        <div className="grid grid-cols-4 gap-2">
          {["Kcal", "Proteína", "Hidratos", "Grasas"].map((m) => (
            <div key={m} className="flex flex-col gap-1">
              <span className="text-xs text-muted">{m}</span>
              <span className="font-display text-xl font-semibold">—</span>
            </div>
          ))}
        </div>
        <span className="text-xs text-muted">Objetivos: se configuran con la pauta de tu nutricionista.</span>
      </Card>

      <ul aria-label="Estados de una comida" className="flex flex-wrap gap-2 text-xs">
        {STATES.map((s) => (
          <li key={s.label} className={`rounded-full px-2.5 py-1.5 ${s.cls}`}>{s.label}</li>
        ))}
      </ul>

      <ul className="flex flex-col gap-2.5">
        {MEALS.map((m) => (
          <li key={m.name} className="flex flex-col gap-1 rounded-[var(--radius-tile)] border border-dashed border-line-strong bg-surface px-4 py-3.5">
            <span className="text-[15px] font-semibold">{m.name}</span>
            <span className="text-[12.5px] leading-snug text-muted">{m.detail}</span>
          </li>
        ))}
      </ul>

      <Pending>El registro de comidas (tarea 8) y la pauta de tu nutricionista se activan al conectar la base de datos. El PDF de la pauta aún no ha llegado.</Pending>
    </>
  );
}
