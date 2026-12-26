import { LoaderCircle, TriangleAlert } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "./components/button";
import { Shell } from "./components/shell";
import { appointment, finishAppointment, medicines, owner, patient, visits } from "./data";

function endTime(startsAt: string, minutes: number) {
  const [hour, minute] = startsAt.split(":").map(Number);
  const total = hour * 60 + minute + minutes;
  return [Math.floor(total / 60) % 24, total % 60].map((part) => String(part).padStart(2, "0")).join(":");
}

export function App() {
  return (
    <Shell product="Paddock" nav={["Today", "Patients", "Stock"]} current="Today">
      <header>
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
            <h1 className="text-2xl font-semibold">{patient.name}</h1>
            {patient.allergies.map((allergy) => (
              <p key={allergy} className="flex items-center gap-1.5 rounded-lg bg-danger-soft py-1 pr-2.5 pl-2 text-sm font-semibold text-danger">
                <TriangleAlert aria-hidden="true" className="size-4 shrink-0" />
                {allergy} allergy
              </p>
            ))}
          </div>
          <p className="shrink-0 text-sm/8 tabular-nums text-muted">
            {appointment.startsAt}–{endTime(appointment.startsAt, appointment.minutes)}
          </p>
        </div>
        <ul role="list" className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
          <li>{patient.breed}</li>
          <li>{patient.ageYears} years old</li>
          <li>{patient.sex}</li>
        </ul>
      </header>

      <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <section>
            <h2 className="text-lg font-semibold text-balance">{appointment.reason}</h2>
            <figure className="mt-2">
              <blockquote className="max-w-[65ch] text-pretty">“{appointment.notesFromOwner}”</blockquote>
              <figcaption className="flex flex-wrap items-center gap-x-5 text-sm text-muted">
                {owner.name}, owner
                <a
                  href={`tel:${owner.phone.replaceAll(" ", "")}`}
                  className="flex h-11 items-center rounded-lg whitespace-nowrap tabular-nums text-brand hover:underline focus-visible:outline-2 focus-visible:outline-brand"
                >
                  {owner.phone}
                </a>
              </figcaption>
            </figure>
          </section>
          <NotesForm />
        </div>
        <PatientRecord />
      </div>
    </Shell>
  );
}

function NotesForm() {
  const [notes, setNotes] = useState("");
  const [savedNotes, setSavedNotes] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  const finished = savedNotes !== null;
  const unsaved = notes !== (savedNotes ?? "");

  useEffect(() => {
    if (!unsaved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setFailed(false);
    try {
      await finishAppointment(notes);
      setSavedNotes(notes);
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="mt-6" onSubmit={submit}>
      <label htmlFor="notes" className="text-sm font-semibold">Notes</label>
      <textarea
        id="notes"
        name="notes"
        readOnly={saving}
        className="mt-2 block field-sizing-content min-h-44 w-full resize-y rounded-lg bg-surface p-4 text-base inset-ring inset-ring-field focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-brand lg:min-h-72"
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
      />
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <Button type="submit" variant={finished && !unsaved ? "secondary" : "primary"} aria-disabled={saving} aria-busy={saving} className="max-sm:w-full">
          <span className={saving ? "opacity-0" : undefined}>{finished ? "Save notes" : "Finish appointment"}</span>
          {saving && <LoaderCircle aria-hidden="true" className="absolute size-4 motion-safe:animate-spin" />}
        </Button>
        <div className="text-sm font-medium">
          <p role="status">{finished && !unsaved && !saving && !failed && "Appointment finished"}</p>
          <p role="alert" className="text-danger">{failed && "Notes weren’t saved. Try again."}</p>
        </div>
      </div>
    </form>
  );
}

function PatientRecord() {
  return (
    <div className="grid content-start gap-10 text-sm lg:pt-1.5">
      <section>
        <h2 className="font-semibold">Weight</h2>
        <div className="mt-2 flex justify-between gap-4">
          <p className="tabular-nums">
            {patient.weightKg} kg, was {patient.previousWeightKg} kg
          </p>
          <p className="shrink-0 text-muted">{patient.weighedOn}</p>
        </div>
      </section>

      {medicines.length > 0 && (
        <section>
          <h2 className="font-semibold">Medicines</h2>
          <ul role="list" className="mt-2 grid gap-4">
            {medicines.map((medicine) => (
              <li key={medicine.name}>
                <div className="flex justify-between gap-4">
                  <p className="font-medium">{medicine.name}</p>
                  <p className="shrink-0 text-muted">Until {medicine.until}</p>
                </div>
                <p>{medicine.dose}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {visits.length > 0 && (
        <section>
          <div className="flex justify-between gap-4">
            <h2 className="font-semibold">Previous visits</h2>
            <p className="text-muted">
              {visits.length} of {patient.visits}
            </p>
          </div>
          <ul role="list" className="mt-2 grid gap-5">
            {visits.map((visit) => (
              <li key={visit.date}>
                <div className="flex justify-between gap-4">
                  <p className="shrink-0 font-medium">{visit.date}</p>
                  <p className="text-end text-muted">{visit.vet}</p>
                </div>
                <p className="mt-0.5 text-pretty">{visit.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
