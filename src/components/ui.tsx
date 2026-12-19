import Link from "next/link";
import type { ReactNode } from "react";

export function Card({ children, className = "", as: Tag = "section" }: { children: ReactNode; className?: string; as?: "section" | "div" | "article" }) {
  return <Tag className={`rounded-[var(--radius-card)] border border-line bg-surface p-5 animate-rise ${className}`}>{children}</Tag>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="text-[11px] font-semibold tracking-[1.2px] text-lime uppercase">{children}</span>;
}

export function CardTitle({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <h2 className="font-display text-[17px] font-semibold">{children}</h2>
      {aside ? <span className="text-xs text-muted">{aside}</span> : null}
    </div>
  );
}

export function PageHeader({ kicker, title, action }: { kicker: string; title: string; action?: ReactNode }) {
  return (
    <header className="flex items-end justify-between gap-3">
      <div className="flex flex-col gap-1">
        <span className="text-[13px] text-muted">{kicker}</span>
        <h1 className="font-display text-[28px] font-bold tracking-[-0.5px]">{title}</h1>
      </div>
      {action}
    </header>
  );
}

export function StatTile({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="flex flex-col gap-1.5 rounded-[var(--radius-tile)] border border-line bg-surface px-3 py-3.5">
      <span className="text-xs text-muted">{label}</span>
      <span className="font-display text-[22px] font-semibold leading-none">{value}</span>
      {hint ? <span className="text-[11px] text-muted">{hint}</span> : null}
    </div>
  );
}

export function ProgressRow({ label, value, ratio }: { label: string; value: string; ratio: number }) {
  const pct = Math.max(0, Math.min(1, ratio)) * 100;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between text-[13px]">
        <span>{label}</span>
        <span className="text-muted">{value}</span>
      </div>
      <div className="h-1.5 rounded-full bg-line" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}>
        <div className="h-full rounded-full bg-lime transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function PrimaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="flex h-12 items-center justify-center rounded-[var(--radius-control)] bg-lime text-[15px] font-semibold text-bg hover:bg-lime-hover">
      {children}
    </Link>
  );
}

export function SecondaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="flex h-[52px] items-center justify-center rounded-[var(--radius-tile)] border-[1.5px] border-line-strong text-[15px] font-semibold tracking-[0.5px] hover:border-muted">
      {children}
    </Link>
  );
}

/** Aviso honesto para funciones que se activan en una tarea posterior del MVP. */
export function Pending({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border border-dashed border-line-strong px-4 py-3 text-[12.5px] leading-relaxed text-muted">{children}</p>
  );
}
