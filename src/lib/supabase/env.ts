// Configuración pública de Supabase. Si falta, la app funciona en modo vista previa (sin guardar datos).
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

/** Solo servidor: el único email que puede entrar en esta app personal. */
export function allowedEmail(): string {
  return (process.env.ALLOWED_EMAIL ?? "").trim().toLowerCase();
}

export function isAllowed(email: string | null | undefined): boolean {
  const allowed = allowedEmail();
  return Boolean(allowed && email && email.trim().toLowerCase() === allowed);
}
