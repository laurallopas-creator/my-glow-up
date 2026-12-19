"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/", label: "Inicio", d: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" },
  { href: "/alimentacion", label: "Alimentación", d: "M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 21V3c-2 1-3 4-3 7h3" },
  { href: "/entrenamiento", label: "Entreno", d: "M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12" },
  { href: "/progreso", label: "Progreso", d: "M4 19h16M6 15l4-4 3 3 5-6" },
  { href: "/perfil", label: "Perfil", d: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-nav/95 backdrop-blur pb-[max(env(safe-area-inset-bottom),12px)] pt-2 md:static md:border-t-0 md:bg-transparent md:pb-0"
    >
      <ul className="mx-auto grid max-w-md grid-cols-5 md:max-w-none md:grid-cols-1 md:gap-1">
        {ITEMS.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-1 text-[10.5px] md:flex-row md:justify-start md:gap-3 md:rounded-xl md:px-3 md:text-sm ${active ? "text-lime md:bg-surface" : "text-[#8e949a] hover:text-ink"}`}
              >
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d={item.d} />
                </svg>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
