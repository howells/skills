export type Stage = { id: string; name: string; opensAt: string; closesAt: string; changeoverMinutes: number };

export type Act = {
  id: string;
  name: string;
  stageId: string;
  minutes: number;
  /** People to ring if they are late. */
  contact: { name: string; phone: string };
  note?: string;
  arrived: boolean;
};

/** Music has to stop when a stage closes. Each act starts after the one before it and the changeover. */
export const stages: Stage[] = [
  { id: "main", name: "Main stage", opensAt: "13:00", closesAt: "21:45", changeoverMinutes: 30 },
  { id: "barn", name: "Barn", opensAt: "12:00", closesAt: "22:00", changeoverMinutes: 20 },
  { id: "orchard", name: "Orchard", opensAt: "14:00", closesAt: "20:00", changeoverMinutes: 15 },
];

/** In playing order. */
export const acts: Act[] = [
  { id: "a1", name: "Saltmarsh Choir", stageId: "main", minutes: 40, contact: { name: "Peg Linton", phone: "+44 7700 900310" }, arrived: true },
  { id: "a2", name: "The Fairweather Brass Band", stageId: "main", minutes: 50, contact: { name: "Rhys Morgan", phone: "+44 7700 900311" }, note: "Twelve chairs, no monitors", arrived: true },
  { id: "a3", name: "Odalys Quintero Trio", stageId: "main", minutes: 60, contact: { name: "Odalys Quintero", phone: "+44 7700 900312" }, arrived: false },
  { id: "a4", name: "Nightjar", stageId: "main", minutes: 60, contact: { name: "Sam Okoro", phone: "+44 7700 900313" }, note: "Own sound engineer", arrived: false },
  { id: "a5", name: "Imogen and the Weathermen", stageId: "main", minutes: 75, contact: { name: "Imogen Vale", phone: "+44 7700 900314" }, arrived: false },
  { id: "a6", name: "Kestrel Road", stageId: "main", minutes: 105, contact: { name: "Jo Tamblyn", phone: "+44 7700 900315" }, note: "Smoke machine, tell the fire steward", arrived: false },
  { id: "a7", name: "Tin Whistle Club", stageId: "barn", minutes: 45, contact: { name: "Eilidh Shaw", phone: "+44 7700 900316" }, arrived: true },
  { id: "a8", name: "Low Water", stageId: "barn", minutes: 60, contact: { name: "Dev Anand", phone: "+44 7700 900317" }, arrived: false },
  { id: "a9", name: "Marrow", stageId: "barn", minutes: 90, contact: { name: "Kit Lowell", phone: "+44 7700 900318" }, arrived: false },
];

const saved = () => new Promise<void>((resolve) => setTimeout(resolve, 400));

/** Saves the playing order for one stage. */
export async function saveOrder(stageId: string, actIds: string[]) {
  await saved();
  return { stageId, actIds };
}

export async function updateAct(act: Act) {
  await saved();
  return act;
}

export async function removeAct(id: string) {
  await saved();
  return { id };
}

/** Puts back an act that was removed. */
export async function restoreAct(act: Act) {
  await saved();
  return act;
}
