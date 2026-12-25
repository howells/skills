export const hiveTypes = ["National", "Langstroth", "WBC", "Top bar", "Warré"] as const;

export type Hive = {
  id: string;
  name: string;
  /** Where the hive stands, such as "Orchard, by the gate". */
  place: string;
  type: (typeof hiveTypes)[number];
  /** The year the queen was marked. Unknown for a swarm. */
  queenYear?: number;
  lastInspectedOn: string | null;
  inspectionCount: number;
};

export type NewHive = Pick<Hive, "name" | "place" | "type" | "queenYear">;

/** Inspections, harvests and reminders all belong to a hive, so nothing else works until there is one. */
export const hives: Hive[] = [];

export async function addHive(hive: NewHive): Promise<Hive> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return { ...hive, id: crypto.randomUUID(), lastInspectedOn: null, inspectionCount: 0 };
}
