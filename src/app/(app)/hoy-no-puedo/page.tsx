import Link from "next/link";
import { HoyNoPuedoPicker } from "./picker";

export const metadata = { title: "Hoy no puedo · MY GLOW UP" };

export default function HoyNoPuedoPage() {
  return (
    <>
      <Link href="/" className="self-start py-3 text-sm text-lime">Volver a Inicio</Link>
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-[30px] font-bold leading-tight tracking-[-0.5px]">Hoy no puedo</h1>
        <p className="text-[15px] leading-relaxed text-muted">Está bien. Dime qué pasa y adaptamos el día, sin acumular nada para mañana.</p>
      </header>
      <HoyNoPuedoPicker />
      <p className="text-[12.5px] leading-relaxed text-muted">Antes de cambiar tus objetivos de la semana, la app te pregunta. Nunca resta puntos.</p>
    </>
  );
}
