"use client";

import { useActionState } from "react";
import { authenticate, type LoginState } from "./actions";

const initial: LoginState = { status: "idle" };
const inputCls =
  "h-12 rounded-[var(--radius-control)] border border-line bg-surface-2 px-4 text-base text-ink placeholder:text-muted focus:border-lime focus:outline-none";

export function LoginForm() {
  const [state, action, pending] = useActionState(authenticate, initial);

  return (
    <form action={action} className="flex flex-col gap-3">
      <label htmlFor="email" className="text-sm font-medium">Email</label>
      <input id="email" name="email" type="email" required autoComplete="email" inputMode="email" className={inputCls} />

      <label htmlFor="password" className="mt-1 text-sm font-medium">Contraseña</label>
      <input id="password" name="password" type="password" required minLength={8} autoComplete="current-password" className={inputCls} />

      <button
        type="submit"
        name="mode"
        value="signin"
        disabled={pending}
        className="mt-2 h-12 rounded-[var(--radius-control)] bg-lime text-[15px] font-semibold text-bg hover:bg-lime-hover disabled:opacity-60"
      >
        {pending ? "Un momento…" : "Entrar"}
      </button>
      <button
        type="submit"
        name="mode"
        value="signup"
        disabled={pending}
        className="h-12 rounded-[var(--radius-control)] border border-line-strong text-[15px] font-medium hover:border-muted disabled:opacity-60"
      >
        Es la primera vez: crear mi cuenta
      </button>

      {state.status === "error" ? <p role="alert" className="text-sm text-alert">{state.message}</p> : null}
      {state.status === "confirm" ? (
        <p role="status" className="rounded-xl border border-line bg-surface p-4 text-sm leading-relaxed text-ink-soft">{state.message}</p>
      ) : null}
      <p className="text-xs leading-relaxed text-muted">La sesión se mantiene en este dispositivo. Solo puede entrar el email autorizado.</p>
    </form>
  );
}
