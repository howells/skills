export type Day = {
  date: string;
  /** Kilowatt hours. Null when there was no reading. */
  river: number | null;
  solar: number | null;
  used: number | null;
};

export const today = "2026-12-14";

export const days: Day[] = [
  { date: "2026-12-01", river: 412, solar: 38, used: 391 },
  { date: "2026-12-02", river: 405, solar: 22, used: 402 },
  { date: "2026-12-03", river: 388, solar: 51, used: 417 },
  { date: "2026-12-04", river: 361, solar: 64, used: 438 },
  { date: "2026-12-05", river: 340, solar: 70, used: 495 },
  { date: "2026-12-06", river: null, solar: null, used: null },
  { date: "2026-12-07", river: 322, solar: 12, used: 401 },
  { date: "2026-12-08", river: 455, solar: 4, used: 396 },
  { date: "2026-12-09", river: 590, solar: 0, used: 410 },
  { date: "2026-12-10", river: 604, solar: 9, used: 405 },
  { date: "2026-12-11", river: 571, solar: 31, used: 412 },
  { date: "2026-12-12", river: 520, solar: 44, used: 508 },
  { date: "2026-12-13", river: 488, solar: 47, used: 467 },
  { date: "2026-12-14", river: 463, solar: 18, used: 399 },
];

/** The meter was being replaced on this day. */
export const meterOff = "2026-12-06";

/** What the river and roofs together should make, with the range it should fall in nine times out of ten. */
export const forecast = [
  { date: "2026-12-15", made: 450, low: 425, high: 478, usualUse: 405 },
  { date: "2026-12-16", made: 422, low: 380, high: 470, usualUse: 402 },
  { date: "2026-12-17", made: 610, low: 520, high: 705, usualUse: 408 },
  { date: "2026-12-18", made: 655, low: 530, high: 790, usualUse: 415 },
  { date: "2026-12-19", made: 540, low: 400, high: 700, usualUse: 490 },
];

/** Spare power is sold to the grid and any shortfall is bought from it. Pence per kilowatt hour. */
export const prices = { sell: 9.5, buy: 27.2 };

/** Heating the hall for a day takes about this much. */
export const hallHeatingKwh = 140;
