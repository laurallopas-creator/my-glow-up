import { LoginForm } from "./form";

export const metadata = { title: "Entrar · MY GLOW UP" };

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-8 px-6 py-12">
      <div className="flex flex-col gap-3">
        <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-lime" />
        <h1 className="font-display text-3xl font-bold tracking-tight">MY GLOW UP</h1>
        <p className="text-[15px] leading-relaxed text-muted">No se trata de hacerlo perfecto, sino de no dejar de avanzar.</p>
      </div>
      <LoginForm />
    </main>
  );
}
