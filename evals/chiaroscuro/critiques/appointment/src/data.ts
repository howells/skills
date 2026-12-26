export const appointment = {
  id: "apt_55213",
  startsAt: "10:40",
  minutes: 20,
  room: "Room 2",
  status: "IN_PROGRESS",
  reason: "Follow-up on front left leg",
  notesFromOwner: "Still limping after long walks. Eating well.",
  syncedAt: "2026-12-15T10:38:51Z",
};

export const patient = {
  name: "Biscuit",
  species: "Dog",
  breed: "Border terrier",
  sex: "Female, spayed",
  ageYears: 7,
  weightKg: 8.4,
  previousWeightKg: 8.9,
  weighedOn: "2 December",
  allergies: ["Penicillin"],
  visits: 14,
};

export const owner = { name: "Marcus Oyelaran", phone: "+44 7700 900318" };

export const medicines = [{ name: "Meloxicam", dose: "0.8 mg once a day, with food", until: "19 December" }];

export const visits = [
  { date: "2 December", vet: "Dr Amara Lindqvist", summary: "Lame on front left leg. No fracture on X-ray. Started meloxicam." },
  { date: "14 August", vet: "Dr Amara Lindqvist", summary: "Yearly booster. All well." },
  { date: "3 March", vet: "Dr Joel Farrow", summary: "Ear infection, right side. Rash after penicillin, changed to doxycycline." },
];

export async function finishAppointment(notes: string) {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return { id: appointment.id, notes };
}
