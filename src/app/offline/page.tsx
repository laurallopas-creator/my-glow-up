import Link from "next/link";

export const metadata = { title: "Sin conexión · MY GLOW UP" };

export default function OfflinePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-4 px-6">
      <h1 className="font-display text-3xl font-bold">Sin conexión</h1>
      <p className="text-muted">No hay internet ahora mismo. Tus datos están a salvo; vuelve a intentarlo cuando recuperes la conexión.</p>
      <Link href="/" className="text-lime">Reintentar</Link>
    </main>
  );
}
