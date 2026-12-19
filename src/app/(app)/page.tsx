import Link from "next/link";
import { Card, CardTitle, Eyebrow, PageHeader, Pending, PrimaryLink, ProgressRow, SecondaryLink, StatTile } from "@/components/ui";
import { REFERENCE_WEEK, WEEKLY_GOALS } from "@/lib/plan";
import { longDateEs, todayInMadrid } from "@/lib/dates";

export const dynamic = "force-dynamic";

const QUICK = ["Comida", "Foto", "Entreno", "Pasos", "Peso", "Medidas", "Descanso", "Calendario"];

export default function InicioPage() {
  const now = new Date();
  const { weekday } = todayInMadrid(now);
  const today = REFERENCE_WEEK.find((d) => d.weekday === weekday)!;

  return (
    <>
      <PageHeader kicker={longDateEs(now)} title="Tu día" />

      <Card className="flex flex-col gap-3.5">
        <Eyebrow>Tu misión de hoy</Eyebrow>
        <div className="flex flex-col gap-1.5">
          <h2 className="font-display text-[22px] font-semibold">{today.title}</h2>
          <span className="text-sm text-muted">
            {today.focus}
            {today.maxMinutes ? ` · máx. ${today.maxMinutes} min` : ""}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-ink-soft">Una sugerencia, no una obligación. Registra lo que hagas y ChatGPT te orienta.</p>
        <div className="rounded-xl bg-surface-2 px-3.5 py-3 text-[13px] text-ink-soft">¿Poco tiempo? {today.shortAlternative}</div>
        <PrimaryLink href="/entrenamiento">Ver entrenamiento</PrimaryLink>
      </Card>

      <Card className="flex flex-col gap-3">
        <CardTitle>¿Qué has hecho hoy?</CardTitle>
        <Pending>Aquí podrás contarlo con tus palabras y ver las propuestas de ChatGPT. Se activa al conectar la base de datos y la integración.</Pending>
      </Card>

      <div className="grid grid-cols-3 gap-2.5">
        <StatTile label="Kcal" value="—" hint="objetivo: tu pauta" />
        <StatTile label="Proteína" value="—" hint="objetivo: tu pauta" />
        <StatTile label="Pasos" value="—" hint="de 10.000" />
      </div>

      <Card className="flex flex-col gap-3.5">
        <CardTitle aside="Semana realista">Esta semana</CardTitle>
        {WEEKLY_GOALS.map((g) => (
          <ProgressRow key={g.id} label={g.label} value={`— de ${g.target}`} ratio={0} />
        ))}
      </Card>

      <section aria-label="Accesos rápidos" className="grid grid-cols-4 gap-2.5">
        {QUICK.map((q) => (
          <button
            key={q}
            type="button"
            disabled
            title="Disponible al conectar la base de datos"
            className="flex h-[72px] flex-col items-center justify-center gap-1.5 rounded-[var(--radius-tile)] border border-line bg-surface text-xs text-ink/60"
          >
            <span aria-hidden="true" className="flex h-[22px] w-[22px] items-center justify-center rounded-full border-[1.5px] border-lime/50 text-[15px] leading-none text-lime/60">+</span>
            {q}
          </button>
        ))}
      </section>

      <SecondaryLink href="/hoy-no-puedo">HOY NO PUEDO</SecondaryLink>
      <p className="text-center text-xs text-muted">
        Los contadores muestran «—» hasta que haya registros reales. <Link href="/perfil" className="text-lime">Estado del proyecto</Link>
      </p>
    </>
  );
}
