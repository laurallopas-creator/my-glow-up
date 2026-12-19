// Reglas sencillas de HOY NO PUEDO (sin IA). Ningún caso resta puntos ni acumula sesiones perdidas.
export type HoyNoPuedoReason = "q15" | "tired" | "noTime" | "motivation";

export interface HoyNoPuedoPlan {
  label: string;
  title: string;
  body: string;
}

export const HOY_NO_PUEDO: Record<HoyNoPuedoReason, HoyNoPuedoPlan> = {
  q15: {
    label: "Tengo 15 minutos",
    title: "Sesión corta o paseo",
    body: "Una sesión exprés de 15 minutos o un paseo. Cuenta como día activo.",
  },
  tired: {
    label: "Estoy agotada",
    title: "Hoy toca recuperar",
    body: "Descanso y, si te apetece, algo de movilidad suave. Recuperar también es parte del proceso.",
  },
  noTime: {
    label: "No tengo tiempo",
    title: "Reorganizamos la semana",
    body: "Movemos la sesión a otro día con hueco. Las sesiones perdidas no se acumulan.",
  },
  motivation: {
    label: "He perdido la motivación",
    title: "Una acción pequeña",
    body: "Bajamos esta semana a nivel supervivencia. Hoy basta con una cosa: registrar una comida o salir a caminar un rato.",
  },
};

export const HOY_NO_PUEDO_ORDER: HoyNoPuedoReason[] = ["q15", "tired", "noTime", "motivation"];
