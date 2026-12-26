export const sections = ["Today", "Orders", "Recipes", "Stock"];

export const now = "2026-12-15T04:10:00Z";

export const summary = {
  ordersToday: 14,
  ordersYesterday: 12,
  unitsToday: 1286,
  unitsYesterday: 1194,
  revenueToday: 3142.5,
  revenueYesterday: 2987.0,
  onTimeRate30Days: 0.964,
  wasteRate30Days: 0.031,
  lastSyncedAt: "2026-12-15T04:08:12Z",
};

export type Batch = { id: string; product: string; units: number; oven: string; startsAt: string; status: "done" | "baking" | "waiting" };

export const batches: Batch[] = [
  { id: "B-2201", product: "White sourdough", units: 320, oven: "Oven 1", startsAt: "03:15", status: "done" },
  { id: "B-2202", product: "Croissant", units: 410, oven: "Oven 2", startsAt: "03:50", status: "baking" },
  { id: "B-2203", product: "Seeded rye", units: 96, oven: "Oven 1", startsAt: "04:20", status: "waiting" },
  { id: "B-2204", product: "Baguette", units: 280, oven: "Oven 1", startsAt: "04:45", status: "waiting" },
  { id: "B-2205", product: "Focaccia", units: 60, oven: "Oven 2", startsAt: "05:00", status: "waiting" },
  { id: "B-2206", product: "Cinnamon bun", units: 120, oven: "Oven 2", startsAt: "05:30", status: "waiting" },
];

export type Order = { id: string; customer: string; units: number; leavesAt: string; van: string; status: "packed" | "on track" | "late"; reason?: string };

export const orders: Order[] = [
  { id: "4471", customer: "Harbour Hotel", units: 180, leavesAt: "05:15", van: "Van 1", status: "late", reason: "Croissants finish at 05:25" },
  { id: "4472", customer: "Bell Street Deli", units: 64, leavesAt: "05:15", van: "Van 1", status: "packed" },
  { id: "4473", customer: "Ormond Café", units: 48, leavesAt: "05:30", van: "Van 2", status: "on track" },
  { id: "4474", customer: "St Anne's Primary School", units: 210, leavesAt: "06:00", van: "Van 2", status: "on track" },
  { id: "4475", customer: "The Copper Kettle", units: 36, leavesAt: "06:00", van: "Van 2", status: "on track" },
  { id: "4476", customer: "Fenwick & Daughters Grocers", units: 152, leavesAt: "06:30", van: "Van 1", status: "on track" },
];

export type Ingredient = { name: string; remainingKg: number; neededTodayKg: number; nextDelivery: string };

export const ingredients: Ingredient[] = [
  { name: "Strong white flour", remainingKg: 420, neededTodayKg: 265, nextDelivery: "Wednesday" },
  { name: "Rye flour", remainingKg: 18, neededTodayKg: 41, nextDelivery: "Thursday" },
  { name: "Butter", remainingKg: 74, neededTodayKg: 62, nextDelivery: "Wednesday" },
  { name: "Yeast", remainingKg: 9, neededTodayKg: 5, nextDelivery: "Friday" },
];
