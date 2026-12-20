import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isAllowed } from "@/lib/supabase/env";

// Enlace de confirmación del email: crea la sesión y, la primera vez, carga los datos de partida.
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  if (!code) return NextResponse.redirect(`${origin}/login`);

  const supabase = await createClient();
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  // Si el enlace se abre en otro navegador, el email queda confirmado igualmente: basta con entrar con la contraseña.
  if (error || !data.user) return NextResponse.redirect(`${origin}/login`);

  if (!isAllowed(data.user.email)) {
    await supabase.auth.signOut();
    return NextResponse.redirect(`${origin}/login`);
  }
  await supabase.rpc("seed_my_baseline");
  return NextResponse.redirect(`${origin}/`);
}
