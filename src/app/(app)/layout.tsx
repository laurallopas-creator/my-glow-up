import { BottomNav } from "@/components/BottomNav";

// Móvil: navegación inferior. Ordenador: menú lateral a la izquierda.
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-5xl flex-col md:flex-row md:gap-8 md:px-6">
      <aside className="hidden md:block md:w-52 md:shrink-0 md:pt-14">
        <p className="mb-6 px-3 font-display text-lg font-bold tracking-tight">MY GLOW UP</p>
        <BottomNav />
      </aside>
      <main className="flex flex-1 flex-col gap-4 px-5 pb-28 pt-[max(env(safe-area-inset-top),24px)] md:max-w-xl md:px-0 md:pb-12 md:pt-14">
        {children}
      </main>
      <div className="md:hidden">
        <BottomNav />
      </div>
    </div>
  );
}
