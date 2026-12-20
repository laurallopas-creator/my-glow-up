import { Card, CardTitle, PageHeader } from "@/components/ui";
import { BASELINE } from "@/lib/baseline";
import { isSupabaseConfigured } from "@/lib/supabase/env";

const POINTS = [
  { label: "Entrenamiento", value: 20 },
  { label: "Objetivo de pasos", value: 10 },
  { label: "Revisión semanal", value: 10 },
  { label: "Registro de alimentación", value: 5 },
  { label: "Registro de descanso", value: 5 },
];

const CONNECTIONS = [
  { label: "Base de datos (Supabase)", state: isSupabaseConfigured ? "Conectada" : "Sin configurar" },
  { label: "ChatGPT", state: "Sin configurar" },
  { label: "Claude", state: "Sin configurar" },
  { label: "Apple Health y báscula", state: "Sin configurar" },
];

export default function PerfilPage() {
  const rows = [
    { label: "Edad", value: `${BASELINE.ageYears} años` },
    { label: "Altura", value: `${BASELINE.heightCm} cm` },
    { label: "Descanso habitual", value: BASELINE.restHabit },
    { label: "Zona horaria", value: BASELINE.timezone },
  ];
  return (
    <>
      <PageHeader kicker="Recomposición corporal" title="Perfil" />

      <Card className="py-1.5">
        <dl>
          {rows.map((r) => (
            <div key={r.label} className="flex min-h-11 items-center justify-between border-b border-line text-sm last:border-b-0">
              <dt className="text-muted">{r.label}</dt>
              <dd>{r.value}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <Card className="flex flex-col gap-2.5">
        <CardTitle>Puntos por constancia</CardTitle>
        {POINTS.map((p) => (
          <div key={p.label} className="flex justify-between text-sm">
            <span>{p.label}</span>
            <span className="font-semibold text-lime">{p.value}</span>
          </div>
        ))}
        <p className="text-xs text-muted">El descanso, las vacaciones, la enfermedad y las comidas libres nunca restan.</p>
      </Card>

      <Card className="py-1.5">
        <h2 className="sr-only">Conexiones</h2>
        <ul>
          {CONNECTIONS.map((c) => (
            <li key={c.label} className="flex min-h-12 items-center justify-between border-b border-line text-sm last:border-b-0">
              <span>{c.label}</span>
              <span className="text-xs text-muted">{c.state}</span>
            </li>
          ))}
        </ul>
      </Card>

      {isSupabaseConfigured ? (
        <form action="/auth/signout" method="post">
          <button type="submit" className="h-12 w-full rounded-[var(--radius-control)] border border-line-strong text-sm text-muted hover:text-ink">Cerrar sesión</button>
        </form>
      ) : null}
    </>
  );
}
