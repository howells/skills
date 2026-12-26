export const today = "2026-12-15";

export type LoanStatus = "requested" | "approved" | "on_loan" | "overdue" | "returned";

export type Loan = {
  id: string;
  accessionNumber: string;
  object: string;
  borrower: string;
  city: string;
  contact: { name: string; email: string };
  startsOn: string;
  dueBackOn: string;
  returnedOn: string | null;
  insuredForGbp: number;
  status: LoanStatus;
  conditionOut: string;
  courier: string | null;
  createdAt: string;
  updatedAt: string;
};

const people = {
  coast: { name: "Ines Marlow", email: "ines.marlow@northerncoast.example" },
  leith: { name: "Callum Reid", email: "c.reid@leithtrade.example" },
  halden: { name: "Greta Vogt", email: "g.vogt@stadtmuseum-halden.example" },
  whitcombe: { name: "Oliver Teague", email: "oliver@whitcombehouse.example" },
  exmoor: { name: "Sunita Rao", email: "s.rao@royalalbertexmoor.example" },
  maritime: { name: "Tom Pellew", email: "tpellew@maritimestudies.example" },
};

export const loans: Loan[] = [
  { id: "ln_0912", accessionNumber: "1984.112", object: "Bronze hare", borrower: "Leith Museum of Trade", city: "Edinburgh", contact: people.leith, startsOn: "2026-06-01", dueBackOn: "2026-12-01", returnedOn: null, insuredForGbp: 42000, status: "overdue", conditionOut: "Small chip on left ear, stable", courier: "Hollis Fine Art", createdAt: "2026-03-11T10:22:00Z", updatedAt: "2026-12-02T08:00:00Z" },
  { id: "ln_0920", accessionNumber: "1931.7", object: "Portrait of Agnes Hale", borrower: "Museum of the Northern Coast", city: "Whitby", contact: people.coast, startsOn: "2026-07-14", dueBackOn: "2026-12-22", returnedOn: null, insuredForGbp: 185000, status: "on_loan", conditionOut: "Good. Frame reglazed May 2026", courier: "Hollis Fine Art", createdAt: "2026-04-02T09:10:00Z", updatedAt: "2026-07-15T14:31:00Z" },
  { id: "ln_0931", accessionNumber: "2002.45.1-2", object: "Pair of duelling pistols", borrower: "Whitcombe House and Gardens", city: "Bath", contact: people.whitcombe, startsOn: "2026-09-01", dueBackOn: "2027-02-28", returnedOn: null, insuredForGbp: 23500, status: "on_loan", conditionOut: "Good. Case lock is stiff", courier: null, createdAt: "2026-05-19T11:45:00Z", updatedAt: "2026-09-02T09:00:00Z" },
  { id: "ln_0935", accessionNumber: "1967.203", object: "Harbour at Low Tide", borrower: "Centre for Maritime Studies", city: "Falmouth", contact: people.maritime, startsOn: "2026-10-05", dueBackOn: "2027-04-05", returnedOn: null, insuredForGbp: 96000, status: "on_loan", conditionOut: "Fine craquelure in sky, stable", courier: "Marsh & Sons", createdAt: "2026-06-30T16:02:00Z", updatedAt: "2026-10-06T10:12:00Z" },
  { id: "ln_0944", accessionNumber: "1899.18", object: "Ceremonial collar, silver gilt", borrower: "Stadtmuseum Halden", city: "Halden", contact: people.halden, startsOn: "2027-01-18", dueBackOn: "2027-07-18", returnedOn: null, insuredForGbp: 310000, status: "approved", conditionOut: "Not yet checked", courier: "Hollis Fine Art", createdAt: "2026-09-08T13:20:00Z", updatedAt: "2026-11-27T15:44:00Z" },
  { id: "ln_0951", accessionNumber: "1978.60", object: "Ship's bell, HMS Corran", borrower: "Centre for Maritime Studies", city: "Falmouth", contact: people.maritime, startsOn: "2027-03-01", dueBackOn: "2027-09-01", returnedOn: null, insuredForGbp: 12000, status: "requested", conditionOut: "Not yet checked", courier: null, createdAt: "2026-12-10T09:37:00Z", updatedAt: "2026-12-10T09:37:00Z" },
  { id: "ln_0897", accessionNumber: "1955.31", object: "Delft tulip vase", borrower: "Royal Albert Gallery, Exmoor", city: "Minehead", contact: people.exmoor, startsOn: "2026-02-10", dueBackOn: "2026-08-10", returnedOn: "2026-08-07", insuredForGbp: 58000, status: "returned", conditionOut: "Hairline crack at base, stable", courier: "Marsh & Sons", createdAt: "2025-11-14T12:00:00Z", updatedAt: "2026-08-07T16:20:00Z" },
  { id: "ln_0888", accessionNumber: "2011.9", object: "Weaver's pattern book", borrower: "Leith Museum of Trade", city: "Edinburgh", contact: people.leith, startsOn: "2025-11-03", dueBackOn: "2026-05-03", returnedOn: "2026-05-01", insuredForGbp: 7500, status: "returned", conditionOut: "Spine fragile, display open at p. 40", courier: null, createdAt: "2025-08-21T10:05:00Z", updatedAt: "2026-05-01T11:15:00Z" },
];
