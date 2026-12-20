"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { isAllowed, isSupabaseConfigured } from "@/lib/supabase/env";

export interface LoginState {
  status: "idle" | "confirm" | "error";
  message?: string;
}

// Email + contraseña: funciona dentro de la app instalada en el iPhone
// (un enlace por correo se abriría en Safari, que no comparte sesión con la app).
const schema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8),
  mode: z.enum(["signin", "signup"]),
});

const GENERIC = "Email o contraseña incorrectos.";

export async function authenticate(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!isSupabaseConfigured) {
    return { status: "error", message: "La app aún no está conectada a la base de datos." };
  }
  const parsed = schema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    mode: formData.get("mode"),
  });
  if (!parsed.success) {
    return { status: "error", message: "Revisa el email. La contraseña debe tener al menos 8 caracteres." };
  }
  const { email, password, mode } = parsed.data;
  if (!isAllowed(email)) return { status: "error", message: GENERIC };

  const supabase = await createClient();

  if (mode === "signup") {
    const h = await headers();
    const origin = h.get("origin") ?? `https://${h.get("host")}`;
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${origin}/auth/callback` },
    });
    if (error) return { status: "error", message: "No se ha podido crear la cuenta. Si ya la tienes, pulsa «Entrar»." };
    if (!data.session) {
      return { status: "confirm", message: "Te hemos enviado un correo para confirmar tu email. Ábrelo y después vuelve aquí y pulsa «Entrar»." };
    }
  } else {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      return error.code === "email_not_confirmed"
        ? { status: "error", message: "Antes de entrar, confirma tu email con el correo que te enviamos." }
        : { status: "error", message: GENERIC };
    }
  }

  // Primera vez: carga tus datos de partida (no hace nada si ya están)
  await supabase.rpc("seed_my_baseline");
  redirect("/");
}
