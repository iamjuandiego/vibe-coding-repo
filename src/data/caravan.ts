export type StepState = "done" | "current" | "upcoming";

/**
 * Cambia el estado cuando avance la autocaravana.
 * done = hecho, current = en curso, upcoming = todavía no.
 * Seguro y preparación están en curso a propósito: la unidad está comprada y aún no en ruta.
 */
export const caravanSteps: { id: "bought" | "insurance" | "prep" | "firstTrip" | "collabs"; state: StepState }[] = [
  { id: "bought", state: "done" },
  { id: "insurance", state: "current" },
  { id: "prep", state: "current" },
  { id: "firstTrip", state: "upcoming" },
  { id: "collabs", state: "upcoming" }
];
